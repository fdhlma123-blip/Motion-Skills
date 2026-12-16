import fs from "node:fs";
const skill=fs.readFileSync(".agents/skills/arabic-motion-studio/SKILL.md","utf8"),p=JSON.parse(fs.readFileSync("projects/demo/project.json","utf8")),ledger=JSON.parse(fs.readFileSync("style-ledger/styles.json","utf8"));
const checks={frontmatter:skill.startsWith("---\nname: arabic-motion-studio\n"),rtl:skill.includes('dir="rtl"'),scenes:p.scenes.length>=3,ledger:Array.isArray(ledger.styles),narrationSeparate:typeof p.narration.text==="string"&&p.scenes.every(s=>typeof s.title==="string")};
console.log(JSON.stringify(checks,null,2));if(Object.values(checks).some(v=>!v))process.exit(1);
