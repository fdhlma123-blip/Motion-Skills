import fs from "node:fs";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {spawnSync} from "node:child_process";
import {chromium} from "playwright";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),args=process.argv.slice(2),i=args.indexOf("--project");
const projectPath=path.resolve(root,i>=0?args[i+1]:"projects/demo/project.json");
if(!fs.existsSync(projectPath))throw new Error("Project manifest not found: "+projectPath);
const p=JSON.parse(fs.readFileSync(projectPath,"utf8")),fps=p.format?.fps||30,w=p.format?.width||1080,h=p.format?.height||1920;
if(!p.scenes?.length)throw new Error("Project needs at least one scene.");
const voice=p.narration?.file?path.resolve(path.dirname(projectPath),p.narration.file):null;
let voiceDuration=0;
if(voice&&fs.existsSync(voice)){const q=spawnSync("ffprobe",["-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",voice],{encoding:"utf8"});if(q.status!==0)throw new Error(q.stderr);voiceDuration=Number(q.stdout.trim())||0;}
const base=p.scenes.reduce((n,s)=>n+Number(s.duration||1),0),duration=Math.max(base,voiceDuration+(p.tailSeconds??.8)),scale=duration/base,totalFrames=Math.ceil(duration*fps);
const out=path.resolve(root,p.output||"dist/"+p.id),frames=path.join(out,"frames");fs.mkdirSync(frames,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
try{
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});await page.goto(pathToFileURL(path.join(root,"src/player.html")).href);await page.evaluate(()=>document.fonts.ready);
 const starts=[];let cursor=0;for(const s of p.scenes){starts.push(cursor);cursor+=Number(s.duration||1)*scale;}
 for(let f=0;f<totalFrames;f++){const sec=f/fps;let idx=starts.findLastIndex(v=>v<=sec);if(idx<0)idx=0;idx=Math.min(idx,p.scenes.length-1);
  const local=sec-starts[idx],sd=Number(p.scenes[idx].duration||1)*scale;
  await page.evaluate(({p,f,idx,progress,totalFrames})=>window.drawFrame(p,f,idx,progress,totalFrames),{p,f,idx,progress:Math.min(1,local/Math.min(.7,sd)),totalFrames});
  await page.screenshot({path:path.join(frames,String(f).padStart(6,"0")+".png")});
 }
 const ff=["-y","-framerate",String(fps),"-i",path.join(frames,"%06d.png")];
 if(voice&&fs.existsSync(voice))ff.push("-i",voice,"-map","0:v:0","-map","1:a:0","-c:a","aac","-b:a","192k","-af","loudnorm=I=-14:TP=-1.5:LRA=11");
 else ff.push("-an");
 ff.push("-c:v","libx264","-preset","veryfast","-crf","19","-pix_fmt","yuv420p","-r",String(fps),"-movflags","+faststart","-t",String(duration),path.join(out,"video.mp4"));
 const enc=spawnSync("ffmpeg",ff,{encoding:"utf8"});if(enc.status!==0)throw new Error("FFmpeg encode failed: "+enc.stderr.slice(-4000));
 fs.writeFileSync(path.join(out,"render.json"),JSON.stringify({project:p.id,width:w,height:h,fps,duration,frames:totalFrames,sceneTimingScale:scale,voice:voice&&fs.existsSync(voice)?voice:null,voiceDuration},null,2));
 console.log(JSON.stringify({status:"rendered",output:path.join(out,"video.mp4"),duration,frames:totalFrames,voiceDuration,sceneTimingScale:scale}));
}finally{await browser.close();}
