## 基本结构

SillyTavern 的回复需要包含以下标签，前端会自动解析并显示：

```xml
<imotoshinkan_maintext>
正文内容（支持托莉娜对话标签和背景切换）
</imotoshinkan_maintext>

<imotoshinkan_branches>
分支选项1
分支选项2
分支选项3
</imotoshinkan_branches>

<imotoshinkan_snapshots>
快照信息（游戏状态快照）
</imotoshinkan_snapshots>

<imotoshinkan_variables>
变量信息（当前变量状态）
</imotoshinkan_variables>
```

## 正文格式（maintext）

### 1. 托莉娜对话标签

格式：`<托莉娜|底图|表情|杂项|阴影标志|对话内容>`

**参数说明：**
- **底图**：立绘的底层图片，如 `SockW-Nude`、`SockW-P1`、`BareLeg` 等
- **表情**：角色表情，如 `Normal`、`Happy`、`Shy1`、`Angry1` 等
- **杂项**：特殊效果，如 `MouthHair`（留空表示无）
- **阴影标志**：显示阴影时填写 `阴影`，不显示时留空
- **对话内容**：托莉娜的对话文本

**示例：**
```
<托莉娜|SockW-Nude|Normal|||啊 哥哥……>
<托莉娜|SockW-Nude|Happy|||托莉娜一直也在期待着 能够回到哥哥身边的今天>
<托莉娜|SockW-Nude|Shy1|||……啊 对不起>
<托莉娜|SockW-Nude|Shy2|MouthHair|阴影|托莉娜 又尝试向哥哥撒娇了呢>
```

### 2. 背景切换标签

格式：`<背景|背景名称>`

**可用背景名称：**
- `Dark_World_10`、`Dark_World_11`、`Dark_World_13` 等
- `Fantasy_World_1`、`Fantasy_World_2`、`Fantasy_World_3` 等
- `Desert`、`Grassland`、`Snowfield`、`Lava1`、`Lava2` 等
- `Tower_Prison_4`、`Tower_Prison_9`、`Tower_Prison_11` 等
- 其他在资源列表中标记为"背景"的资源名称

**示例：**
```
<背景|Fantasy_World_1>
<托莉娜|SockW-Nude|Normal|||我们来到了一个奇幻的世界>
```

### 3. 完整对话示例

```
<imotoshinkan_maintext>
<背景|Fantasy_World_1>
<托莉娜|SockW-Nude|Normal|||啊 哥哥……>
<托莉娜|SockW-Nude|Normal|||…我回来了 托莉娜 回到家了哟>
<托莉娜|SockW-Nude|Sad|||……嗯 确实是 很久不见了呢 已经连续两年 没能够跟哥哥见面…>
<托莉娜|SockW-Nude|Happy|||托莉娜一直也在期待着 能够回到哥哥身边的今天>
<背景|Grassland>
<托莉娜|SockW-P1|Shy1|||……啊 对不起>
<托莉娜|SockW-P1|Shy2|MouthHair|阴影|托莉娜 又尝试向哥哥撒娇了呢>
</imotoshinkan_maintext>
```

**注意事项：**
- 背景标签会影响后续所有对话，直到出现新的背景标签
- 多个对话标签会按顺序显示，玩家可以点击左右区域切换
- 左侧30%区域：上一句对话
- 右侧70%区域：下一句对话

## 分支选项格式（branches）

每行一个选项，前端会自动显示为可点击的选项列表。

**示例：**
```
<imotoshinkan_branches>
拥抱托莉娜
轻抚她的头发
询问她的近况
</imotoshinkan_branches>
```

## 快照格式（snapshots）

快照格式必须严格按照以下格式：

```
天数,星期几,时间,总结
```

**格式说明：**
- **天数**：目前为止的总天数（数字，如 `140`）
- **星期几**：当前星期（如 `星期一`、`星期二` 等）
- **时间**：当前天的时间，必须是以下五种之一：`早`、`中`、`晚`、`夜`、`午夜`
- **总结**：当前回复的总结（文本描述）

**示例：**
```
<imotoshinkan_snapshots>
140,星期一,早,托莉娜回到家中，与哥哥重逢，表达了思念之情
</imotoshinkan_snapshots>
```

**更多示例：**
```
<imotoshinkan_snapshots>
1,星期一,早,游戏开始，托莉娜从寄宿学校归来
</imotoshinkan_snapshots>

<imotoshinkan_snapshots>
50,星期三,中,托莉娜在教会帮忙，哥哥前来探望
</imotoshinkan_snapshots>

<imotoshinkan_snapshots>
100,星期五,晚,二人一起准备晚餐，温馨的日常时光
</imotoshinkan_snapshots>

<imotoshinkan_snapshots>
200,星期日,夜,托莉娜向哥哥倾诉心事
</imotoshinkan_snapshots>
```

## 变量更新格式（UpdateVariable）

按照酒馆助手标准格式进行变量更新：

```xml
<UpdateVariable>
    <Analysis>$(IN ENGLISH$)
        - calculate time passed: ${分析经过的时间}
        - decide whether dramatic updates are allowed as it's in a special case or the time passed is more than usual: yes or no
        - ${分析每个变量是否需要更新}
        - ${检查变量变化条件是否满足}
        ...
    </Analysis>
    _.set('${变量路径}', ${旧值}, ${新值});//${更新原因}
    _.add('${变量路径}', ${增量});//${更新原因}
    _.assign('${变量路径}', ${键或索引}, ${值});//${更新原因}
</UpdateVariable>
```

### 可用命令

| 命令 | 参数 | 说明 | 示例 |
|------|------|------|------|
| `_.set` | `'路径', 旧值, 新值` | 设置变量值 | `_.set('托莉娜.状态', 1, 2);//状态升级` |
| `_.add` | `'路径', 增量` | 数值增加/减少 | `_.add('系统.体力.当前体力值', -10);//体力消耗` |
| `_.assign` | `'路径', 键/索引, 值` | 数组/对象赋值 | `_.assign('托莉娜.技能[0]', '新技能', '等级');` |
| `_.remove` | `'路径', 键/索引/值` | 删除数组/对象元素 | `_.remove('托莉娜.物品', '过期道具');` |

### 变量更新规则

#### 托莉娜状态 (stat_data.托莉娜.状态)
- **取值范围**: 1-4
- **状态说明**:
  - `1`: 黄发+P1表情+P1衣服+P1阴影（正常状态）
  - `2`: 黄发+P1表情+P2衣服+P2阴影（轻度变化）
  - `3`: 白发+P3表情+P3衣服+P3阴影（中度变化）
  - `4`: 白发+P3表情+P4衣服+P4阴影（重度变化）

#### 系统变量 (stat_data.系统.*)
- **时间**: `"早"` / `"中"` / `"晚"` / `"夜"` / `"午夜"`
- **天气**: `"晴"` / `"雨"` / `"阴"` / `"雪"` 等
- **体力**: 包含 `当前体力值` 和 `当前体力值上限`
- **星期**: `"星期一"` / `"星期二"` / `"星期三"` / `"星期四"` / `"星期五"` / `"星期六"` / `"星期日"`

#### 托莉娜基础变量 (stat_data.托莉娜.基础.*)
- **堕落值**: 0-100的数值，表示堕落程度
- **堕落阶段**: 1-4，与状态对应
- **Hstate表**: H状态相关统计
  - 现时魔力、现时魔力需求
  - 从{{user}}吸取魔力次数/总量
  - 总吸取魔力次数/总量
  - 与{{user}}高潮次数
  - 与{{user}}口交次数
  - 与{{user}}足交次数

### 示例

```xml
<UpdateVariable>
    <Analysis>
        - calculate time passed: approximately 1 hour from morning greeting
        - decide whether dramatic updates are allowed: no, normal daily interaction
        - check affection changes: user shows care and concern, positive interaction
        - check time progression: still morning, no major time change needed
        - check stamina: normal conversation, minimal stamina change
        - update affection based on user's warm welcome
        - check if any status changes are warranted: no significant changes yet
    </Analysis>
    _.add('托莉娜.基础.堕落值', 1);//托莉娜感受到哥哥的思念，轻微堕落值增加
    _.set('系统.时间.当前时间', "早", "中");//时间从早晨推进到中午
    _.set('系统.时间.已经过天数', 0, 1);//第一天开始
    _.add('系统.体力.当前体力值', -5);//轻度体力消耗
</UpdateVariable>
```

## 变量显示格式（variables）

用于显示当前游戏变量的状态，可以是任意文本。

**示例：**
```
<imotoshinkan_variables>
stat_data.托莉娜.状态 = 1
stat_data.系统.时间.当前时间 = 早
stat_data.系统.时间.星期 = 星期一
stat_data.系统.体力.当前体力值 = 95
stat_data.系统.体力.当前体力值上限 = 100
stat_data.托莉娜.基础.堕落值 = 5
</imotoshinkan_variables>
```

## 完整示例

以下是一个完整的 SillyTavern 回复示例：

```
<imotoshinkan_maintext>
<背景|Fantasy_World_1>
<托莉娜|SockW-Nude|Normal|||啊 哥哥……>
<托莉娜|SockW-Nude|Normal|||…我回来了 托莉娜 回到家了哟>
<托莉娜|SockW-Nude|Sad|||……嗯 确实是 很久不见了呢 已经连续两年 没能够跟哥哥见面…>
<托莉娜|SockW-Nude|Happy|||托莉娜一直也在期待着 能够回到哥哥身边的今天>
<托莉娜|SockW-Nude|Shy1|||……啊 对不起>
<托莉娜|SockW-Nude|Shy2|||托莉娜 又尝试向哥哥撒娇了呢>
</imotoshinkan_maintext>

<imotoshinkan_branches>
用力抱紧托莉娜
轻抚她的头发
询问她在寄宿学校的生活
</imotoshinkan_branches>

<imotoshinkan_snapshots>
140,星期一,早,托莉娜回到家中，与哥哥重逢，表达了思念之情
</imotoshinkan_snapshots>

<UpdateVariable>
    <Analysis>
        - calculate time passed: approximately 1 hour from morning greeting
        - decide whether dramatic updates are allowed: no, normal daily interaction
        - check affection changes: user shows care and concern, positive interaction
        - check time progression: still morning, no major time change needed
        - check stamina: normal conversation, minimal stamina change
        - update affection based on user's warm welcome
    </Analysis>
    _.add('托莉娜.基础.堕落值', 1);//托莉娜感受到哥哥的思念，轻微堕落值增加
    _.set('系统.时间.当前时间', "早", "早");//时间仍在早晨
    _.set('系统.时间.星期', "星期一", "星期一");//星期不变
</UpdateVariable>
```

## 表情列表参考

### P1 系列（阶段1-2，绿瞳）
- `Normal`、`Happy`、`Sad`、`Shy1`、`Shy2`、`Shy3`、`Shy4`
- `Angry1`、`Angry2`、`Shock1`、`Shock2`、`Shock3`、`Shock4`
- `Smile`、`Cry`、`Worry1`、`Worry2`、`Nervous`、`Okay`
- `rebuke1`、`rebuke2`、`appalling`、`Bitter`、`Disappoint`
- `Evade1`、`Evade2`、`Focus`、`KissWaiting`、`msgk`、`msgk-noHeart`
- `Sigh`、`Speechless`、`Stare`、`Unhappy`

### P3 系列（阶段3-4，异色瞳）
- 与 P1 系列相同的表情名称，但使用不同的图片资源

## 底图列表参考

- `SockW-Nude`、`SockW-P1`、`SockW-P2`、`SockW-P3`、`SockW-Maid`
- `BareLeg`、`BareLegNude`
- `NudeLeg-Maid`
- `SockB-Maid`、`SockB-Nude`、`SockB-P3`、`SockB-P4`

## 杂项列表参考

- `MouthHair`：嘴部毛发效果
- `BlackFace`：黑脸效果
- `Brush`：刷子效果
- `Tear`：眼泪效果

## 注意事项

1. **标签必须完整**：所有标签必须正确闭合，否则前端可能无法正确解析
2. **背景标签作用范围**：背景标签会影响后续所有对话，直到出现新的背景标签
3. **对话顺序**：多个对话标签会按出现顺序显示，玩家可以通过点击切换
4. **可选标签**：`branches`、`snapshots`、`variables` 是可选的，如果不需要可以省略
5. **变量读取**：前端会自动读取 `stat_data` 中的变量来更新立绘、时间天气系统、体力条等
6. **变量更新**：使用 `<UpdateVariable>` 标签按照酒馆助手标准格式进行变量更新

## 测试建议

在 SillyTavern 中测试时，建议：
1. 先发送一个简单的对话测试标签解析
2. 测试背景切换功能
3. 测试多段对话的切换功能
4. 测试分支选项的显示
5. 确认变量读取是否正确（时间、天气、体力等）
6. 测试变量更新功能（使用 `<UpdateVariable>` 标签）
7. 确认变量更新后前端UI是否正确响应（立绘变化、时间显示、体力条等）

