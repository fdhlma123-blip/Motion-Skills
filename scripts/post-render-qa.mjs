import fs from "node:fs";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {spawnSync} from "node:child_process";
import {chromium} from "playwright";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),args=process.argv.slice(2),i=args.indexOf("--project");
const projectPath=path.resolve(root,i>=0?args[i+1]:"projects/demo/project.json"),p=JSON.parse(fs.readFileSync(projectPath,"utf8"));
const out=path.resolve(root,p.output||"dist/"+p.id),video=path.join(out,"video.mp4"),issues=[],checks={videoExists:fs.existsSync(video)};
if(!checks.videoExists)issues.push("Missing rendered MP4.");
const probe=spawnSync("ffprobe",["-v","error","-show_entries","stream=codec_type,width,height,r_frame_rate,codec_name,duration:format=duration","-of","json",video],{encoding:"utf8"});
let meta={},videoStream,audioStream,formatDuration=0;
if(probe.status!==0)issues.push("ffprobe could not inspect output.");else{
 meta=JSON.parse(probe.stdout);videoStream=meta.streams?.find(s=>s.codec_type==="video");audioStream=meta.streams?.find(s=>s.codec_type==="audio");formatDuration=Number(meta.format?.duration)||0;
 checks.dimensions=videoStream?.width===p.format.width&&videoStream?.height===p.format.height;
 checks.h264=videoStream?.codec_name==="h264";checks.duration=formatDuration>0;
 const [num,den]=(videoStream?.r_frame_rate||"0/1").split("/").map(Number);checks.frameRate=den>0&&Math.abs(num/den-p.format.fps)<0.01;
 const voicePath=p.narration?.file?path.resolve(path.dirname(projectPath),p.narration.file):null,expectedAudio=!!(voicePath&&fs.existsSync(voicePath));
 checks.audioPresence=!expectedAudio||!!audioStream;
 const audioDuration=Number(audioStream?.duration)||0;
 checks.audioDuration=!expectedAudio||(audioDuration>0&&audioDuration>=Math.max(0,formatDuration-(p.tailSeconds??.8)-1.5));
 if(!checks.dimensions)issues.push("Unexpected dimensions.");if(!checks.h264)issues.push("Output is not H.264.");
 if(!checks.duration)issues.push("Invalid video duration.");if(!checks.frameRate)issues.push("Unexpected frame rate.");
 if(!checks.audioPresence)issues.push("Narration exists but MP4 has no audio stream.");if(!checks.audioDuration)issues.push("Audio stream is unexpectedly short.");
}
let loudness=null;
if(audioStream){const loud=spawnSync("ffmpeg",["-hide_banner","-i",video,"-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],{encoding:"utf8"});
 const match=(loud.stderr||"").match(/\{\s*"input_i"[\s\S]*?\}/);if(match){try{const d=JSON.parse(match[0]);loudness={integrated_lufs:Number(d.input_i),true_peak_dbtp:Number(d.input_tp),loudness_range_lu:Number(d.input_lra)};}catch{}}
}
checks.loudnessMeasured=!audioStream||!!loudness;if(!checks.loudnessMeasured)issues.push("Could not measure final audio loudness.");
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});let overflow=[],overlaps=[];
try{
 const page=await browser.newPage({viewport:{width:p.format.width,height:p.format.height}});
 await page.goto(pathToFileURL(path.join(root,"src/player.html")).href);await page.evaluate(()=>document.fonts.ready);
 for(let s=0;s<p.scenes.length;s++){
  const start=p.scenes.slice(0,s).reduce((a,x)=>a+x.duration,0);
  for(const t of [0,.5,.95]){
   const sec=start+p.scenes[s].duration*t,frame=Math.round(sec*p.format.fps);
   await page.evaluate(({p,frame,s,t})=>window.drawFrame(p,frame,s,t,1),{p,frame,s,t});
   const g=await page.evaluate(()=>{const r=id=>{const b=document.getElementById(id).getBoundingClientRect();return {left:b.left,right:b.right,top:b.top,bottom:b.bottom};};return {title:r("title"),body:r("body"),eyebrow:r("eyebrow"),caption:r("caption"),w:innerWidth,h:innerHeight};});
   for(const key of ["title","body","eyebrow","caption"]){const b=g[key];if(b.left<0||b.right>g.w||b.top<0||b.bottom>g.h)overflow.push({scene:s,point:t,element:key,box:b});}
   const intersects=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
   for(const [a,b] of [["eyebrow","title"],["title","body"],["body","caption"]])if(intersects(g[a],g[b]))overlaps.push({scene:s,point:t,elements:[a,b],boxes:{[a]:g[a],[b]:g[b]}});
   const sample=path.join(out,"qa-scene-"+(s+1)+"-"+(t===0?"start":t===.5?"mid":"end")+".png");
   fs.writeFileSync(sample,await page.screenshot());
  }
 }
}catch(e){issues.push("Browser geometry QA failed: "+e.message);}finally{await browser.close();}
checks.textWithinFrame=overflow.length===0;checks.textNoOverlap=overlaps.length===0;
if(overflow.length)issues.push("Text extends outside the frame.");if(overlaps.length)issues.push("Text elements overlap.");
const sheet=spawnSync("ffmpeg",["-y","-pattern_type","glob","-i",path.join(out,"qa-scene-*.png"),"-vf","scale=240:-1,tile=3x3","-frames:v","1",path.join(out,"contact-sheet.jpg")],{encoding:"utf8"});
checks.contactSheet=sheet.status===0&&fs.existsSync(path.join(out,"contact-sheet.jpg"));if(!checks.contactSheet)issues.push("Contact sheet generation failed.");
const report={project:p.id,automated_status:issues.length?"automated-fail":"automated-pass",human_approval:"pending-human-qa",format:{width:p.format.width,height:p.format.height,fps:p.format.fps},duration_seconds:formatDuration,audio:{present:!!audioStream,duration_seconds:Number(audioStream?.duration)||null,loudness},checks,issues,overflow,overlaps,contact_sheet:"contact-sheet.jpg",video:"video.mp4"};
fs.writeFileSync(path.join(out,"visual-qa.json"),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(issues.length)process.exit(1);
