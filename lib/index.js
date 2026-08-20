import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "甲油选择";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "polish_pick",
    description: "甲油选择：按参数返回美甲护理方案。",
    parameters: {"skin":{"type":"string","description":"肤色（白皮/黄皮/黑皮/日常低调/显手白），默认白皮"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const skin = a.skin || "白皮";
  const rows = {
    "白皮": { colors: "豆沙/裸色/浅粉/酒红", avoid: "荧光色（显脏）", tip: "白皮百搭，深浅都好看" },
    "黄皮": { colors: "豆沙/砖红/酒红/焦糖", avoid: "荧光粉/亮橙（显黑）", tip: "黄皮选暖调红棕系显白" },
    "黑皮": { colors: "正红/深紫/金属色", avoid: "浅裸色（对比弱）", tip: "黑皮配高饱和色超好看" },
    "日常低调": { colors: "裸色/奶茶色/透明", avoid: "大亮片", tip: "职场选裸色系不出错" },
    "显手白": { colors: "酒红/车厘子/豆沙", avoid: "黄色系", tip: "深红系是显白王者" },
  };
  const r = rows[skin] || rows["白皮"];
  return { output: { skin, colors: r.colors, avoid: r.avoid, tip: r.tip, note: "选色原则：冷皮选冷调、暖皮选暖调；深色显白、裸色百搭、亮色挑皮。" } };
})(args),
  }));
}

export { apply, inject, name };
