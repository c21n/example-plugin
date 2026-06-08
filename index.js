/**
 * Example Plugin for NNBot
 *
 * A minimal plugin demonstrating the NNBot plugin format.
 * Responds to /hello command with a greeting.
 */

export default {
  name: "example-plugin",
  description: "A simple example plugin for NNBot",

  async handle(event, services) {
    if (event.message === "/hello") {
      return {
        content: `你好 ${event.nickname}！我是示例插件 👋`,
      };
    }
    return null;
  },

  help() {
    return [
      "👋 Example Plugin",
      "",
      "/hello - 打个招呼",
    ].join("\n");
  },
};
