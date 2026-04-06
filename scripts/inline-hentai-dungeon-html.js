/**
 * 将 src/HentaiDungeon 下全部项目 JS 内联进单文件 HTML（HentaiDungeon.html）。
 * 用法：
 *   - 仓库根目录：node scripts/inline-hentai-dungeon-html.js
 *   - src/HentaiDungeon：node inline-hentai-dungeon-html.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src', 'HentaiDungeon');
const outFile = path.join(root, 'HentaiDungeon.html');

const beginingPath = 'interface/begining.js';
const afterJqueryPaths = [
  'character/character.js',
  'resource/illustration.js',
  'resource/svg.js',
  'resource/animations.js',
  'interface/story.js',
  'interface/settings.js',
  'interface/battle.js',
  'interface/app.js',
];

function escapeInlineScript(s) {
  return String(s).replace(/<\/script>/gi, '<\\/script>');
}

function readJs(rel) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) {
    console.warn('[inline-hentai-dungeon-html] 缺失文件，跳过:', rel);
    return '';
  }
  return fs.readFileSync(p, 'utf8');
}

const indexPath = path.join(root, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const jqueryTag = '<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>';

// 去掉原 begining 外链与紧跟的 jquery（改由内联块统一插入，避免重复）
html = html.replace(
  /\s*<!-- 开局界面：[\s\S]*?-->\s*<script src="interface\/begining\.js"><\/script>\s*<!-- 样式与侧边栏[\s\S]*?-->\s*<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/jquery@[^"]+"><\/script>\s*/,
  '\n',
);

// 去掉底部所有本地 script src（须与 index.html 中顺序一致）
html = html.replace(
  /\s*<script src="character\/character\.js"><\/script>\s*<script src="resource\/illustration\.js"><\/script>\s*<script src="resource\/svg\.js"><\/script>\s*<script src="resource\/animations\.js"><\/script>\s*<script src="interface\/story\.js"><\/script>\s*<script src="interface\/settings\.js"><\/script>\s*<script src="interface\/battle\.js"><\/script>\s*<script src="interface\/app\.js"><\/script>\s*/,
  '\n',
);

const beginingInline = escapeInlineScript(readJs(beginingPath));
const bulkInline = afterJqueryPaths
  .map(rel => {
    const body = readJs(rel);
    return `\n/* ========== ${rel} ========== */\n` + body;
  })
  .join('\n');
const bulkEscaped = escapeInlineScript(bulkInline);

const injection = `
    <!-- 内联脚本：由 scripts/inline-hentai-dungeon-html.js 生成；更新请改各 .js 后重跑 node scripts/inline-hentai-dungeon-html.js -->
    <script>
${beginingInline}
    </script>
    ${jqueryTag}
`;

const bottomScript = `
    <script>
${bulkEscaped}
    </script>
`;

// 在 <body> 后紧接注入 begining + jquery（原结构为 body 内先 begining 再 jquery）
html = html.replace('<body>', '<body>' + injection);

// 在 </body> 前注入其余脚本
html = html.replace('</body>', bottomScript + '  </body>');

fs.writeFileSync(outFile, html, 'utf8');
console.log('已写入:', outFile);
