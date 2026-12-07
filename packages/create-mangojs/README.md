# create-mangojs

```bash
npm create mangojs my-service        # new service: layered starter + CLAUDE.md / AGENTS.md / .cursor rules
cd my-service && npm install && npm run build && npm start

npx mangojs-g controller order-item  # per-file generators: controller | service | entity | worker
```

Generated controllers depend on services and never on entities (Controllers -> Services -> Entities). `mangojs-g` refuses to overwrite existing files. Status: 0.x, not published yet.
