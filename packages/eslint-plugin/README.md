# @theunionsquare/eslint-plugin-mangojs

ESLint rule that enforces MangoJS's onion architecture on relative imports: **Controllers -> Services -> Entities**.

```js
// eslint.config.js
import mangojs from "@theunionsquare/eslint-plugin-mangojs";
export default [...mangojs.configs.recommended];
```

| Layer | Recognised by (override with `layers` option) | Must not import |
|-------|-----------------------------------------------|-----------------|
| controller | `/routes/`, `/controllers/`, `.controller.` | entity |
| service | `/services/`, `.service.` | controller |
| entity | `/db/`, `/entities/`, `/models/`, `.entity.` | controller, service |

Only relative imports and re-exports are checked; package imports and files outside a layer are ignored. Status: 0.x, not published yet.
