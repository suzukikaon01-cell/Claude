# 停用的原创英雄

夜绫、绯铃、朔砂、阎钩、幽蝶、绛牙、洛弦、炽轮、霆羽、隆岳这十名原创英雄已从游戏里隐藏，由十名端游英雄代替。代码完整保留在这里，不参与打包和发布。

| 文件 | 内容 |
| --- | --- |
| `originals-v22.js` | 数值和技能机制 |
| `originals-v22-ui.js` | 技能说明、资源条、二段键提示 |
| `originals-v22-bot.js` | 人机连招 |
| `originals-v22-models.js` | 头像、模型、弹道和特效 |
| `test-originals-v22.cjs` | 机制测试：`node parked-heroes/test-originals-v22.cjs` |

## 恢复方法

1. 把四个 `.js` 复制到 `dist/`。
2. 在 `dist/index.html` 里按这个顺序加载：
   - `originals-v22.js` 放在 `heroes-v22.js` 之前；
   - `originals-v22-bot.js` 放在 `lol-heroes-v22-bot.js` 旁边；
   - `originals-v22-models.js` 放在 `heroes-v22-models.js` 之后；
   - `originals-v22-ui.js` 放在 `skill-text-v21.js`、`resource-bars-v21.js`、`recast-ui-v21.js` 之前。
3. 在 `dist/recommended-builds-v21.js` 里给恢复的英雄补上推荐出装。

只想恢复其中几名，就在 `originals-v22.js` 的 `DEF` 里删掉其余英雄。测试环境里用 `V22_PACK=originals` 加载这一包。
