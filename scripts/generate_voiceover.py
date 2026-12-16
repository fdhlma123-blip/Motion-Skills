#!/usr/bin/env python3
"""Optional online Arabic narration via edge-tts. Speech is never trimmed."""
import argparse,json,pathlib,subprocess,sys
ROOT=pathlib.Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument("--project",default="projects/demo/project.json")
parser.add_argument("--optional",action="store_true")
args=parser.parse_args()
project_path=(ROOT/args.project).resolve()
project=json.loads(project_path.read_text(encoding="utf-8"))
text=project.get("narration",{}).get("text","").strip()
if not text: raise SystemExit("Project narration.text is empty")
voice=project["narration"].get("voice","ar-SA-HamedNeural")
output=(project_path.parent/project["narration"].get("file","voice.mp3")).resolve()
output.parent.mkdir(parents=True,exist_ok=True)
try:
 subprocess.run([sys.executable,"-m","edge_tts","--voice",voice,"--text",text,"--write-media",str(output)],check=True)
 probe=subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(output)],check=True,capture_output=True,text=True)
 print(json.dumps({"output":str(output),"duration_seconds":float(probe.stdout.strip()),"voice":voice},ensure_ascii=False))
except Exception as exc:
 if args.optional: print(f"Optional TTS unavailable; render without narration: {exc}",file=sys.stderr)
 else: raise
