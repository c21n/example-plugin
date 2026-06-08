# Example Plugin

一个简单的 NNBot 示例插件，展示插件基本结构和完整的开发提交流程。

## 功能

- `/hello` — 打个招呼

## 安装

通过 NNBot 插件市场安装：

```
/plugin install example-plugin
```

---

## 开发新插件完整流程

### 第一步：创建项目

```bash
mkdir my-awesome-plugin
cd my-awesome-plugin
git init
```

项目结构：

```
my-awesome-plugin/
├── index.js          # 插件入口（必须）
├── package.json      # 依赖声明（可选）
└── README.md         # 文档（推荐）
```

### 第二步：编写插件

创建 `index.js`，导出一个包含 `name`、`handle` 等属性的对象：

```javascript
/**
 * 我的插件
 */

export default {
  // 插件名称（必须，与注册表中的 name 一致）
  name: "my-awesome-plugin",

  // 插件描述
  description: "一个很棒的插件",

  // 消息处理函数（必须）
  // event: 消息事件对象
  // services: 可用服务（llm, storage, config 等）
  // 返回 { content: "回复内容" } 或 null（不回复）
  async handle(event, services) {
    if (event.message === "/ping") {
      return { content: "pong 🏓" };
    }

    // 使用 LLM 服务
    if (event.message.startsWith("/ask ")) {
      const question = event.message.slice(5);
      const answer = await services.llm.chat([
        { role: "user", content: question },
      ]);
      return { content: answer };
    }

    // 使用存储服务
    if (event.message.startsWith("/remember ")) {
      const fact = event.message.slice(10);
      await services.storage.save(`note:${event.userId}`, { fact });
      return { content: "记住了！" };
    }

    return null; // 不回复
  },

  // 帮助信息（推荐）
  help() {
    return [
      "🚀 My Awesome Plugin",
      "",
      "/ping          - 测试连通性",
      "/ask <问题>    - 向 AI 提问",
      "/remember <内容> - 保存笔记",
    ].join("\n");
  },

  // 插件加载时调用（可选）
  async onLoad() {
    console.log("my-awesome-plugin loaded!");
  },

  // 插件卸载时调用（可选）
  async onUnload() {
    console.log("my-awesome-plugin unloaded!");
  },
};
```

### 第三步：本地测试

1. 将插件目录复制到 NNBot 的 `plugins/` 目录：

```bash
cp -r my-awesome-plugin /path/to/NNBot/plugins/
```

2. 启动 NNBot，观察日志确认插件加载：

```
[PluginManager] Loaded plugin: my-awesome-plugin
```

3. 在 QQ 中测试命令：

```
/ping
/hello
/ask 今天天气怎么样？
```

4. 修改代码后会自动热重载（开发模式下）

### 第四步：发布到 GitHub

1. 创建 GitHub 仓库并推送：

```bash
git add -A
git commit -m "feat: initial release"
git remote add origin https://github.com/YOUR_USERNAME/my-awesome-plugin.git
git push -u origin main
```

2. 创建 Release（用于 `download_url`）：

```bash
git tag v1.0.0
git push --tags
```

然后在 GitHub 仓库页面 → Releases → Draft a new release：
- Tag: `v1.0.0`
- Title: `v1.0.0`
- 上传 `index.js` 作为 Release Asset

### 第五步：提交到插件市场

Fork [c21n/NNBot-Plugins](https://github.com/c21n/NNBot-Plugins) 仓库，编辑 `registry.json`，添加你的插件条目：

```json
{
  "my-awesome-plugin": {
    "name": "my-awesome-plugin",
    "display_name": "我的插件",
    "description": "一个很棒的插件",
    "version": "1.0.0",
    "author": "YOUR_USERNAME",
    "repo": "https://github.com/YOUR_USERNAME/my-awesome-plugin",
    "download_url": "https://github.com/YOUR_USERNAME/my-awesome-plugin/releases/download/v1.0.0/index.js",
    "category": "tools",
    "tags": ["实用", "AI"],
    "updated_at": "2026-06-08T00:00:00Z"
  }
}
```

然后提交 Pull Request。

### 第六步：用户安装

合并后，用户即可通过以下方式安装：

```
/plugin install my-awesome-plugin
```

或在 WebUI 插件市场中点击「安装」。

---

## 注册表字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `name` | ✅ | 插件 ID，与 `index.js` 中的 `name` 一致 |
| `display_name` | ✅ | 显示名称 |
| `description` | ✅ | 插件描述 |
| `version` | ✅ | 语义化版本号 |
| `author` | ✅ | 作者 GitHub 用户名 |
| `repo` | ✅ | GitHub 仓库地址 |
| `download_url` | ✅ | 插件文件下载地址（Release Asset） |
| `category` | ❌ | 分类：`ai`、`tools`、`chat`、`utility`、`integration` |
| `tags` | ❌ | 标签数组 |
| `stars` | ❌ | GitHub stars 数 |
| `updated_at` | ❌ | 最后更新时间（ISO 8601） |
| `pinned` | ❌ | 是否推荐（显示在推荐位） |
| `nnbot_version` | ❌ | 兼容的 NNBot 版本 |

## 插件分类

| 分类 | 说明 |
|------|------|
| `ai` | AI 相关（LLM、图像生成等） |
| `tools` | 工具类（查询、计算、转换等） |
| `chat` | 聊天增强（表情、游戏等） |
| `utility` | 实用功能（提醒、笔记等） |
| `integration` | 第三方集成（GitHub、RSS 等） |

---

## API 参考

### 事件对象 (event)

| 字段 | 类型 | 说明 |
|------|------|------|
| `message` | `string` | 消息内容 |
| `userId` | `string` | 用户 ID |
| `nickname` | `string` | 用户昵称 |
| `groupId` | `string?` | 群 ID（私聊为 `null`） |
| `groupName` | `string?` | 群名 |
| `timestamp` | `number` | 时间戳 |
| `type` | `string` | `"group_message"` 或 `"private_message"` |

### 服务对象 (services)

| 字段 | 类型 | 说明 |
|------|------|------|
| `llm` | `ILLMService` | LLM 服务（`chat(messages)`） |
| `storage` | `IStorage` | 存储服务（`save/get/delete`） |
| `config` | `Config` | 配置对象 |
| `pluginManager` | `PluginManager` | 插件管理器 |
| `providers` | `ProviderManager` | LLM Provider 管理 |

### 返回值

| 返回 | 行为 |
|------|------|
| `{ content: "..." }` | 回复消息 |
| `null` | 不回复，交给下一个插件处理 |

---

## 常见问题

**Q: 插件支持 npm 依赖吗？**

A: 目前不支持自动安装依赖。如需使用第三方库，请将打包后的文件作为 `index.js` 发布。

**Q: 插件文件有大小限制吗？**

A: 单个插件最大 16MB。

**Q: 如何调试插件？**

A: 使用 `console.log()` 输出日志，NNBot 会自动捕获并显示在控制台。开发模式下修改插件文件会自动热重载。

**Q: 插件可以互相通信吗？**

A: 可以通过 `services.pluginManager` 获取其他插件实例进行交互。
