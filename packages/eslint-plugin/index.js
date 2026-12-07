// Enforces MangoJS onion architecture on import statements:
//   controllers -> services -> entities (database models); never the other way, and
//   controllers must not import entities / database code directly.
// Layers are recognised by path segment. Override with rule options.
export const DEFAULT_LAYERS = {
  controller: ["/routes/", "/controllers/", ".controller."],
  service: ["/services/", ".service."],
  entity: ["/db/", "/entities/", "/models/", ".entity."],
};
// layer -> layers it must not import
export const FORBIDDEN = {
  controller: ["entity"],
  service: ["controller"],
  entity: ["controller", "service"],
};

export function layerOf(path, layers) {
  const p = path.replaceAll("\\", "/");
  for (const [layer, needles] of Object.entries(layers)) {
    if (needles.some((n) => p.includes(n))) return layer;
  }
  return null;
}

export function resolveSpecifier(from, spec) {
  if (!spec.startsWith(".")) return null; // only relative imports are layered
  const parts = from.replaceAll("\\", "/").split("/");
  parts.pop();
  for (const seg of spec.split("/")) {
    if (seg === "." || seg === "") continue;
    if (seg === "..") parts.pop();
    else parts.push(seg);
  }
  return parts.join("/");
}

const layering = {
  meta: {
    type: "problem",
    docs: { description: "Enforce Controllers -> Services -> Entities import direction" },
    schema: [{ type: "object", properties: { layers: { type: "object" } }, additionalProperties: false }],
    messages: { forbidden: "A {{from}} must not import from the {{to}} layer ({{spec}}). Go through the layer below it." },
  },
  create(context) {
    const layers = { ...DEFAULT_LAYERS, ...(context.options[0]?.layers ?? {}) };
    const filename = context.filename ?? context.getFilename();
    const from = layerOf(filename, layers);
    if (!from) return {};
    const check = (node, spec) => {
      if (typeof spec !== "string") return;
      const target = resolveSpecifier(filename, spec);
      if (!target) return;
      const to = layerOf(target, layers);
      if (to && FORBIDDEN[from]?.includes(to)) {
        context.report({ node, messageId: "forbidden", data: { from, to, spec } });
      }
    };
    return {
      ImportDeclaration: (n) => check(n, n.source.value),
      ExportNamedDeclaration: (n) => n.source && check(n, n.source.value),
      ExportAllDeclaration: (n) => check(n, n.source.value),
    };
  },
};

/** Check one file's relative imports; returns [{from,to,spec}] violations (shared with the MCP validate_project tool). */
export function checkSource(filename, code, layers = DEFAULT_LAYERS) {
  const from = layerOf(filename, layers);
  if (!from) return [];
  const out = [];
  for (const m of code.matchAll(/(?:import|export)\s[^'"]*?from\s*['"](\.[^'"]*)['"]|import\s*['"](\.[^'"]*)['"]/g)) {
    const spec = m[1] ?? m[2];
    const target = resolveSpecifier(filename, spec);
    const to = target && layerOf(target, layers);
    if (to && FORBIDDEN[from]?.includes(to)) out.push({ from, to, spec });
  }
  return out;
}

const plugin = { meta: { name: "@theunionsquare/eslint-plugin-mangojs" }, rules: { layering } };
plugin.configs = {
  recommended: [{ plugins: { mangojs: plugin }, rules: { "mangojs/layering": "error" } }],
};
export default plugin;
