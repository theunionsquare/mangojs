# @theunionsquare/mangojs-mcp

[MCP](https://modelcontextprotocol.io) server that gives coding assistants the MangoJS handbook, the public API surface and convention-following scaffolds. Status: 0.x, not published yet.

```json
{ "mcpServers": { "mangojs": { "command": "npx", "args": ["@theunionsquare/mangojs-mcp"] } } }
```

| Tool | What it returns |
|------|-----------------|
| `list_handbook_topics` | Ids of all handbook topics |
| `get_handbook_topic` | A handbook topic's markdown |
| `get_api_surface` | Public exports (from `mangojs.manifest.json`); pass `namespace` for its members |
| `scaffold` | Controller, service or entity code following Controllers -> Services -> Entities |
| `validate_project` | Layering violations in a project directory |

`validate_project` (path) reports Controllers -> Services -> Entities import violations using the same rules as `@theunionsquare/eslint-plugin-mangojs`.
