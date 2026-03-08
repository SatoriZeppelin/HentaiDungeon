const fs = require('fs');
const path = require('path');
const base = process.env.USERPROFILE ? path.join(process.env.USERPROFILE, 'Downloads') : 'c:/Users/Zeppelin/Downloads';
const files = [
  'new-moon-phase-symbol-svgrepo-com.svg',
  'moon-phase-symbol-svgrepo-com.svg',
  'moon-phase-symbol-svgrepo-com (1).svg',
  'moon-phase-symbol-svgrepo-com (2).svg',
  'moon-phase-symbol-svgrepo-com (3).svg',
  'moon-crescent-phase-symbol-svgrepo-com.svg',
  'moon-phase-symbol-svgrepo-com (4).svg',
  'moon-phase-symbol-with-craters-svgrepo-com.svg',
  'moon-phase-svgrepo-com.svg'
];
const names = ['斩月','见切','居合','纳刀','错金','白夜','一闪','心眼','无拍子'];
const vars = ['SKILL_ZANYUE_SVG','SKILL_JIANQIE_SVG','SKILL_JUHE_SVG','SKILL_NADAO_SVG','SKILL_CUOJIN_SVG','SKILL_BAIYE_SVG','SKILL_ISHAN_SVG','SKILL_XINYAN_SVG','SKILL_MUPAIZI_SVG'];
let out = '';
for (let i = 0; i < files.length; i++) {
  const fp = path.join(base, files[i]);
  if (!fs.existsSync(fp)) { console.error('Missing:', fp); continue; }
  let s = fs.readFileSync(fp, 'utf8');
  s = s.replace(/<\?xml[^>]*\?>/, '').replace(/<!DOCTYPE[^>]*>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/fill="#000000"/g, 'fill="currentColor"');
  s = s.replace(/\s+/g, ' ').trim();
  const escaped = s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  out += '  /** ' + names[i] + ' */\n  var ' + vars[i] + ' = \'' + escaped + '\';\n';
}
const dest = path.join(__dirname, '..', 'src', '色色地牢', 'resource', 'svg_minified.txt');
fs.writeFileSync(dest, out, 'utf8');
console.log('Written', out.length, 'chars to', dest);

// Merge into svg.js
const svgPath = path.join(__dirname, '..', 'src', '色色地牢', 'resource', 'svg.js');
let svgContent = fs.readFileSync(svgPath, 'utf8');
const oldBlock = /  \/\*\* 斩月[\s\S]*?var SKILL_JIANQIE_SVG = '[^']*';\n/;
if (!oldBlock.test(svgContent)) {
  console.error('Could not find block to replace in svg.js');
  process.exit(1);
}
svgContent = svgContent.replace(oldBlock, out + '\n');
svgContent = svgContent.replace(
  'SKILL_JIANQIE_SVG: SKILL_JIANQIE_SVG\n  };',
  'SKILL_JIANQIE_SVG: SKILL_JIANQIE_SVG,\n    SKILL_JUHE_SVG: SKILL_JUHE_SVG,\n    SKILL_NADAO_SVG: SKILL_NADAO_SVG,\n    SKILL_CUOJIN_SVG: SKILL_CUOJIN_SVG,\n    SKILL_BAIYE_SVG: SKILL_BAIYE_SVG,\n    SKILL_ISHAN_SVG: SKILL_ISHAN_SVG,\n    SKILL_XINYAN_SVG: SKILL_XINYAN_SVG,\n    SKILL_MUPAIZI_SVG: SKILL_MUPAIZI_SVG\n  };'
);
fs.writeFileSync(svgPath, svgContent, 'utf8');
console.log('Merged into svg.js');
