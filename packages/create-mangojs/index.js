import { mkdirSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";

const AI_HINT = (name) => `# ${name}

This is a MangoJS service (ESM, Node 22+, TypeScript). Before writing code, read the handbook shipped in the package:

- \`node_modules/@theunionsquare/mangojs-core/handbook/index.context.md\` (start here)
- \`node_modules/@theunionsquare/mangojs-core/mangojs.manifest.json\` (public API surface)

Rules:
- Layering is Controllers (\`src/routes\`) -> Services (\`src/services\`) -> Entities (\`src/db\`). Controllers never import entities.
- Import \`reflect-metadata\` once at the entry point (\`src/index.ts\`) before any decorated file.
- Optional features need their peer installed: queues \`bullmq\`, scheduling \`node-schedule\`, Swagger \`swagger-ui-express\`, Postgres \`typeorm\` + \`pg\`, MongoDB \`mongoose\`.
`;

export function files(name) {
  return {
    "package.json": JSON.stringify(
      {
        name,
        version: "0.1.0",
        private: true,
        type: "module",
        engines: { node: ">=22" },
        scripts: { build: "tsc", start: "node dist/index.js", dev: "tsc --watch" },
        dependencies: { "@theunionsquare/mangojs-core": "^0.5.0", "inversify": "^8.2.4", "reflect-metadata": "^0.2.2" },
        devDependencies: { typescript: "^5.6.0", "@types/node": "^22.0.0", "@types/express": "^5.0.0" },
      },
      null,
      2,
    ) + "\n",
    "tsconfig.json": JSON.stringify(
      { compilerOptions: { target: "ES2022", module: "NodeNext", moduleResolution: "NodeNext", strict: true, experimentalDecorators: true, emitDecoratorMetadata: true, outDir: "dist", skipLibCheck: false }, include: ["src"] },
      null,
      2,
    ) + "\n",
    "src/services/hello.service.ts": `import { injectable } from "inversify";\n\n@injectable()\nexport class HelloService {\n  greet(name: string): string {\n    return \`Hello, \${name}!\`;\n  }\n}\n`,
    "src/routes/v1/hello.controller.ts": `import { Controller, Get } from "@theunionsquare/mangojs-core";\nimport type { Request, Response } from "express";\nimport { HelloService } from "../../services/hello.service.js";\n\n@Controller("/api/v1/hello")\nexport class HelloController {\n  private readonly service = new HelloService();\n\n  @Get("/")\n  greet(req: Request, res: Response) {\n    return res.status(200).json({ ok: true, message: this.service.greet(String(req.query.name ?? "world")) });\n  }\n}\n`,
    "src/index.ts": `import "reflect-metadata";\nimport { Builders } from "@theunionsquare/mangojs-core";\nimport { HelloController } from "./routes/v1/hello.controller.js";\n\nconst app = await new Builders.ServerBuilder().setRoutes([HelloController]).build();\nconst port = Number(process.env.PORT ?? 3000);\napp.express!.instance.listen(port, () => console.log(\`listening on :\${port}\`));\n`,
    ".gitignore": "node_modules\ndist\n",
    "CLAUDE.md": AI_HINT(name),
    "AGENTS.md": AI_HINT(name),
    ".cursor/rules/mangojs.mdc": `---\nalwaysApply: true\n---\n${AI_HINT(name)}`,
  };
}

export function create(dir, name = dir.split("/").filter(Boolean).pop()) {
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(name)) throw new Error(`Invalid project name '${name}' (lowercase letters, digits, . _ -)`);
  if (existsSync(dir) && readdirSync(dir).length) throw new Error(`Directory '${dir}' is not empty`);
  const out = files(name);
  for (const [rel, content] of Object.entries(out)) {
    const p = join(dir, rel);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, content);
  }
  return Object.keys(out);
}

const pascal = (s) => s.replace(/(^|[-_ ]+)(\w)/g, (_m, _s, c) => c.toUpperCase());

export function scaffold(kind, name) {
  const N = pascal(name);
  const kebab = N.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  if (kind === "service")
    return { path: `src/services/${kebab}.service.ts`, code: `import { injectable } from "inversify";\n\n@injectable()\nexport class ${N}Service {\n  async list(): Promise<unknown[]> {\n    return [];\n  }\n}\n` };
  if (kind === "controller")
    return { path: `src/routes/v1/${kebab}.controller.ts`, code: `import { Controller, Get, Errors } from "@theunionsquare/mangojs-core";\nimport type { Request, Response } from "express";\nimport { ${N}Service } from "../../services/${kebab}.service.js";\n\n@Controller("/api/v1/${kebab}s")\nexport class ${N}Controller {\n  constructor(private readonly service = new ${N}Service()) {}\n\n  @Get("/")\n  async list(_req: Request, res: Response) {\n    try {\n      return res.status(200).json({ ok: true, data: await this.service.list() });\n    } catch (e) {\n      return Errors.errorHandler(res, e as Error);\n    }\n  }\n}\n` };
  if (kind === "entity")
    return { path: `src/db/models/${kebab}.entity.ts`, code: `import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";\n\n@Entity()\nexport class ${N} {\n  @PrimaryGeneratedColumn("uuid")\n  id!: string;\n\n  @Column()\n  name!: string;\n}\n` };
  if (kind === "worker")
    return { path: `src/workers/${kebab}.worker.ts`, code: `import { QueueWorker } from "@theunionsquare/mangojs-core";\n\n// Requires the optional peer: npm install bullmq\n@QueueWorker("${kebab}", { concurrency: 1 })\nexport class ${N}Worker {\n  async process(job: { data: unknown }): Promise<void> {\n    console.log("processing", job.data);\n  }\n}\n` };
  throw new Error(`Unknown kind '${kind}'. Use controller, service, entity or worker.`);
}

/** Write a generated file under root; refuses to overwrite. */
export function generate(root, kind, name) {
  const { path, code } = scaffold(kind, name);
  const p = join(root, path);
  if (existsSync(p)) throw new Error(`${path} already exists`);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, code);
  return path;
}

