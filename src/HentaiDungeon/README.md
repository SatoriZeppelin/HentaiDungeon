# 色色地牢 - 说明文档

所有文件均属于 **色色地牢** 项目。

## 项目概述

色色地牢（HentaiDungeon）是一个基于网页的战斗部署界面，支持在 SillyTavern 等 AI 对话环境中以前端界面形式运行。左侧为功能列表（切换、角色、杂项、设置），主区域可在战斗区（己方 6 槽、敌方 6 槽）与文字区（字号/字体可调正文）之间切换。点击「切换」后保留选中效果，鼠标离开不会回退。

## 文件结构

```
色色地牢/
├── index.html              # 主 HTML，按顺序引用 character/、resource/、interface/ 下脚本
├── character/
│   └── character.js        # 角色数据：属性、被动/基础/可升级技能、特殊技能列表、已解锁特殊技能（见下方职责表）
├── resource/
│   ├── illustration.js     # 角色立绘 URL（CHARACTER_PORTRAITS）
│   ├── svg.js              # 界面用 SVG 图标（技能攻击/防御、AP、换位等）
│   └── animations.js       # 战斗动画资源 URL（斩击、恢复、状态等 APNG）
├── interface/
│   ├── begining.js         # 开局界面：载入时显示 HentaiDungeon / 色色地牢 标题与左下角协议，需在 app.js 之前加载
│   ├── save.js             # 存档模块：浏览器 localStorage 槽位读写、历史战斗记录、每节点进入时状态（详见下方「存档系统」）
│   ├── app.js              # 入口：内联样式、侧边栏、调用 battle 的 initBattle；角色/地图/背包抽屉、技能解析等
│   ├── skill.js            # 技能公式与描述解析：getBaseDamageForSkill、resolveSkillEffect、getBaseDamageFromResolvedEffect 等，由 app 加载并传入 battle
│   ├── battle.js           # 战斗初始化与 UI：initBattle/initBattleUI、网格、技能弹窗、攻击结算、回合推进（详见 README-battle.md）
│   ├── story.js            # 文字区：字号/字体、正文内容与 setStoryText / getStoryContent
│   ├── settings.js         # 设置面板：打开/关闭、关闭按钮与退出动画
│   └── README-battle.md    # 战斗逻辑说明
├── App.vue                 # 预留 Vue 组件
├── 技能编写说明.md
├── .gitignore
└── README.md
```

## 各 JS 职责规范

| 文件 | 职责 |
|------|------|
| **interface/begining.js** | **开局界面**。载入时全屏显示「HentaiDungeon」「色色地牢」与左下角 CC 协议；背景与参考 index 的 body 底色一致；点击后关闭。需在 app.js 之前加载。 |
| **character/character.js** | **角色数据与角色相关逻辑唯一来源**。定义 `window.CHARACTERS`（每人：name、level、六维、passiveSkills、skills、**specialSkills**、specialSkillsUnlocked）、`window.DEFAULT_PARTY_ORDER`；**特殊技能列表**（getSpecialSkillsForChar）；**白牙召唤**（createSummonBaiya(getDisplayStat)、getBaiyaStatsFromOwner(owner, getDisplayStat)）。通过 `window.色色地牢_character` 暴露给 app/battle。不包含立绘 URL。 |
| **resource/illustration.js** | **立绘资源**。`window.CHARACTER_PORTRAITS`：角色名 → 图片 URL 或相对路径。 |
| **resource/svg.js** | **界面 SVG 图标**。`window.色色地牢_SVG`：攻击/防御/AP/换位/关闭等图标字符串，供技能卡、弹窗、按钮使用。 |
| **resource/animations.js** | **战斗动画资源**。`window.ANIMATIONS`：斩击、恢复、状态等 APNG 的 URL，按 Slash / Recovery / State 等分组。 |
| **interface/app.js** | **界面入口与全局逻辑**。内联注入全部 CSS；侧边栏点击与视图切换（initSidebar）；**调用** battle 的 `initBattle(options)` 完成战斗初始化；**特殊技能点**（getSpecialSkillPointsTotal、getUnspentSpecialSkillPoints）计算与解锁、特殊技能弹窗；角色细则抽屉、地图/背包抽屉；从 `window.色色地牢_character` 取得特殊技能列表/白牙工厂并封装 SUMMON_BAIYA、getBaiyaStatsFromOwner；特殊技能弹窗；getDisplayStat；**加载** skill.js 取得技能公式与描述解析 API 并传入 battle。 |
| **interface/skill.js** | **技能公式与描述解析（独立模块）**。由 app 在 getDisplayStat 就绪后通过 `window.色色地牢_skill.create(getDisplayStat)` 取得 API，再传给 battle。提供 getBaseDamageForSkill（各技能伤害公式）、resolveSkillEffect / resolveSkillEffectWithStats（占位符解析）、getBaseDamageFromResolvedEffect、getSkillEffectForLevel、getShieldForSkill 等；与 **技能编写说明.md** 中的占位符、BUFF_DEFINITIONS 对应。 |
| **interface/battle.js** | **战斗初始化与战斗 UI/回合逻辑**。提供 `initBattle(options)` 与 `initBattleUI(options)`，完成己方/敌方槽位渲染、技能选择弹窗、换位、攻击结算与受击表现；依赖 app 传入的 getParty、getEnemyParty、saveBattleData、getSpecialSkillsForChar、**getBaseDamageForSkill**、**resolveSkillEffect** 等。详见 **interface/README-battle.md**。 |
| **interface/save.js** | **存档模块**。所有存档存于浏览器 localStorage（key：`色色地牢_saves`）。单槽位含：party、enemyParty、buffDefinitions、map、meta、history.recentBattleLog、nodeStates（每地图节点「刚进入时」快照）。对外 `window.色色地牢_save`：getSaveSlots、loadSlot、saveSlot、getLastSlotIndex、setLastSlotIndex。需在 app.js 之前加载。 |
| **interface/story.js** | **文字区**。正文 DOM（#story-content）的字号/字体切换；对外 setStoryText / getStoryContent / initStoryPanel。 |
| **interface/settings.js** | **设置界面**。设置面板的显示/隐藏、关闭按钮、退出动画；对外 openSettings / closeSettings / initSettings。 |

约定：**角色相关数据与逻辑（含特殊技能列表、白牙召唤）一律放在 character/character.js**；**特殊技能点计算与解锁在 interface/app.js**；**技能伤害公式与描述占位符解析在 interface/skill.js**；**战斗初始化与战斗 UI 放在 interface/battle.js**；**存档读写与槽位管理在 interface/save.js**；**资源 URL 放在 resource/**；**界面入口与技能解析调用放在 interface/app.js**。

## 存档系统（interface/save.js）

- **存储位置**：仅浏览器 **localStorage**（key：`色色地牢_saves`），与 map、battle 相关数据一致。
- **单槽位内容**：`party`、`enemyParty`、`buffDefinitions`、`map`（area/pos/nodes/inv）、`meta`（savedAt、areaName 等）、**history.recentBattleLog**（最近一次战斗的日志行，cap 100 条）、**nodeStates**（以地图节点 id 为 key，存该节点「刚进入时」的 party/enemyParty/map/buffDefinitions 快照，cap 50 个节点）。
- **API**（`window.色色地牢_save`）：**getSaveSlots()** 返回槽位摘要（用于读取存档/保存时选择）；**loadSlot(index)** 读取指定槽位；**saveSlot(index, payload)** 写入并设为「最后使用」；**getLastSlotIndex()** / **setLastSlotIndex(n)** 供「继续游戏」使用。
- **加载顺序**：save.js 需在 app.js 之前加载；app 提供 getCurrentGameState、applySavePayload、recordNodeState，并在「继续游戏」/「读取存档」时调用 save 的 loadSlot + applySavePayload；开局「读取存档」在 begining 中展示槽位列表，选中后调用 `window.beginingLoadSaveSlot(index)`；杂项面板中「保存」按钮将当前状态写入 lastIndex 对应槽位。
- **历史与节点状态**：battle 通过 **getRecentBattleLog** / **setBattleLog** 暴露最近战斗日志供存档与读档恢复；地图在 **renderMapContent** 时若检测到 `pos` 变化会调用 **recordNodeState(pos)** 将当前状态写入 `chat.nodeStates[pos]`，随存档一并持久化。

## 角色初始状态

**所有角色**的默认初始状态（见 `character/character.js`）统一定义为：

- **等级**：1
- **自由属性点**（若有）：无加点（如达芙妮的 bonusStr / bonusAgi 等均为 0）
- **技能 1～3**：均为 1 级，未选择分支进阶
- **技能 4**：未解锁（locked: true）
- **特殊技能**：全部未解锁（specialSkillsUnlocked 为空数组 `[]`）

### 测试状态

**测试状态**与初始状态唯一区别为 **等级为 5**，其余约定与上述初始状态相同（自由属性点 0、技能 1～3 为 1 级且未选进阶、技能 4 未解锁、特殊技能未解锁）。用于开发/调试时快速体验高等级数值。

## 技能编写（给 AI / 后续扩展用）

新增或修改技能时，请优先复用现有逻辑，避免重复实现。详见：

- **[技能编写说明.md](./技能编写说明.md)**：技能类型（被动 / 基础 / 可升级）、数据结构、属性占位符 `[Str × 0.2]`、【buff名】与 `BUFF_DEFINITIONS`、分支进阶、以及需复用的函数（`resolveSkillEffect`、`getSkillEffectForLevel`、`wrapBuffRefs` 等）。按该文档写技能即可与当前界面行为一致。
- **特殊技能**：在 `character/character.js` 对应角色的 `specialSkills` 数组中添加/修改项（id、name、ap、tags、effect）；无特殊技能的角色可设为 `specialSkills: []`。

## 路线图生成规范（第 1–14 层可分配格 + 第 15 层首领）

与界面地图网格一致：**总可分配格子 42 格**（第 1–14 层，每层 3 格：`列-行` 为 `1-1`…`14-3`）。**第 15 层**对应节点 `15-0`，**固定为「首领战斗」**；起点为 `0-0`。

### 格子类型与数量（仅指上述 42 格）

| 类型 | 数量范围 | 占比（约） | 说明 |
|------|----------|------------|------|
| **普通战斗** | 14–18 格 | 33%–45% | 遭遇普通敌人，战胜后获得金币与经验，中等概率获得普通～稀有遗物三选一。 |
| **随机事件** | 14–18 格 | 33%–45% | 触发随机事件，结果不定。 |
| **休息点** | 4–6 格 | 10%–14% | 恢复 HP、修复衣物、触发角色间互动。 |
| **精英战斗** | 3–5 格 | 7%–12% | 强力敌人，高风险高回报；必定获得普通～史诗遗物三选一。 |
| **商店** | 3–4 格 | 7%–10% | 消耗金币购买资源。 |
| **宝箱** | 2–3 格 | 5%–7% | 遗物三选一。 |

### 层级限制（列号 = 层号）

- **第 1–3 层**：**禁止**「商店」；可出现：普通战斗、随机事件、休息点、精英战斗、宝箱。
- **第 4–13 层**：可出现：**全部**上述类型。
- **第 14 层**：**禁止**「普通战斗」「精英战斗」；可出现：商店、休息点、随机事件、宝箱。
- **第 15 层**：**固定**「首领战斗」（`15-0`）。

### 分布原则

- 每层至少 1 格为「普通战斗」或「随机事件」。
- **正交相邻**（同一列上下格、同一行左右格）**尽量不出现相同类型**，避免整列三连、整行三连同色；程序生成时优先满足，极难局面下可能短暂放宽。
- 「精英战斗」在同一层内**不相邻**（同一层三个格子中行号相邻则不能同时为精英）。
- 「休息点」**优先**分布在**第 5 层之后**（实现上为较低权重出现在第 1–5 层）。
- 「商店」**优先**分布在**第 4–12 层**（第 13、14 层权重较低；第 1–3 层禁止）。

### 实现说明

开局在 **begining** 中选完难度、区域、祝福并点击「开始冒险」后，由 **`interface/app.js`** 内 **`generateProceduralMapNodes`** 生成 `map.nodes`，并写入可选字段 **`map.revealOrder`**（与程序内生成落子顺序一致，便于存档与对照；**地图初次展开时的显现动画**则对格子 **乱序随机先后**，不跟随 `revealOrder`）。若多轮严格生成仍失败，会对**最后一次尝试**的半成品按列扫描并**强制补全**后写入地图（控制台警告），不再回退为整图替换的默认表。

**程序内的生成顺序**：

1. **先填第十四层**（3 格）：仅允许随机事件、休息点、商店、宝箱；每层至少「普通或随机」在此层等价于至少一格随机事件。
2. **再依次填第四～十三层**（每列 3 格，共 30 格）：六类均可（含商店），按加权随机落子。
3. **舍去多余**：将此时库存中**未分配的「商店」计数清零**（不在 1–3 层消耗）；若剩余总格数 **多于 9**，则随机削减各类计数直到**恰好 9**，多出的类型配额视为舍去。
4. **最后填第一～三层**（每列 3 格，共 9 格）：**不允许商店**，仅普通战斗、随机事件、休息点、精英战斗、宝箱。

起点 `0-0`、首领 `15-0` 仍固定；`revealOrder` 为 **`0-0` → 上述 42 格按生成顺序 → `15-0`**（含强制补全格接在半成品顺序之后）。读档沿用存档中的 `nodes` / `revealOrder`。

---

## 开发建议

- 改角色属性/技能/特殊技能/白牙召唤：改 **character/character.js**。
- 改立绘/图标/动画链接：改 **resource/** 下对应 js。
- 改样式：改 **interface/app.js** 内 CSS。
- 改侧边栏/视图切换/角色面板/特殊技能弹窗：改 **interface/app.js**。
- 改技能伤害公式或描述占位符解析（如 [Str×0.2]、【buff名】）：改 **interface/skill.js**。
- 改战斗初始化或战斗 UI/回合逻辑：改 **interface/battle.js**（详见 interface/README-battle.md）。
- 改存档逻辑、槽位数或持久化内容：改 **interface/save.js**。
- 改文字区：改 **interface/story.js**。
- 改设置界面（打开/关闭、关闭按钮）：改 **interface/settings.js**。
