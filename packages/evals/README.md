# @mangojs/evals

Eval harness for the claim "the handbook helps an assistant produce correct MangoJS code". Each task in `tasks/<id>/task.json` is a prompt plus an HTTP check. For every task the harness generates a fresh project (`create-mangojs`), installs the packed core, lets an assistant change it, then scores:

1. **Compiles**: `tsc` strict passes.
2. **Layering**: no Controllers -> Services -> Entities violations (same check as the ESLint plugin).
3. **Behaviour**: the HTTP check against the running service passes.

```bash
pnpm --filter @mangojs/evals eval:reference            # self-test with the reference solutions (expect all pass)
EVAL_ASSISTANT_CMD='my-assistant-cli --prompt "$EVAL_PROMPT"' node run.mjs --assistant cmd --out results.json
```

`EVAL_ASSISTANT_CMD` runs inside the generated project; the task prompt is in `$EVAL_PROMPT`. To compare with/without the handbook, run twice (second time with the handbook hidden, e.g. by the command removing `node_modules/@theunionsquare/mangojs-core/handbook`) and compare pass rates.

## Status

13 tasks, reference solutions pass 13/13. **No assistant results are published yet**: that needs a model API key and a decision on who pays for the runs (#58). The target is 20-30 tasks, a NestJS baseline for at least 5 and a published pass-rate table.
