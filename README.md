# Example Plugin

一个简单的 NNBot 示例插件，展示插件基本结构。

## 功能

- `/hello` — 打个招呼

## 安装

通过 NNBot 插件市场安装：

```
/plugin install example-plugin
```

## 开发

这是一个最小的 NNBot 插件示例。插件只需导出一个包含以下属性的对象：

```javascript
export default {
  name: "plugin-name",
  description: "插件描述",

  async handle(event, services) {
    // 处理消息，返回 { content: "回复内容" } 或 null
    return null;
  },

  help() {
    return "帮助信息";
  },
};
```

## 事件对象 (event)

| 字段 | 类型 | 说明 |
|------|------|------|
| `message` | string | 消息内容 |
| `userId` | string | 用户 ID |
| `nickname` | string | 用户昵称 |
| `groupId` | string? | 群 ID（私聊为 null） |
| `groupName` | string? | 群名 |
| `timestamp` | number | 时间戳 |

## 服务对象 (services)

| 字段 | 类型 | 说明 |
|------|------|------|
| `llm` | ILLMService | LLM 服务 |
| `storage` | IStorage | 存储服务 |
| `config` | Config | 配置对象 |
| `pluginManager` | PluginManager | 插件管理器 |
