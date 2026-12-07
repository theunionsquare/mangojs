# Roadmap to 1.0

Status is tracked in the milestones and epic issues (#21 and linked issues).

| Release | Theme | State |
|---------|-------|-------|
| 0.5.0 | Everything planned for 0.4.4 (never published) plus cleanup: ESM fixes (#6), audit/dependency cleanup (#7, #8), honest docs (#11, #12), Node 22 + CI (#13, #18), release flow (#15, #19), deprecated exports removed (#17), single Mongo driver (#9), ESM policy (#14), config via options (#16), optional peers (#10) | merged to main; awaiting `v0.5.0` tag + npm publish (tag pushes are blocked from the agent sandbox) |
| 0.6 | Further modularity and polish | not started |
| 0.7 | Generators and machine-readable specs (#20) | not started |
| 0.8 | MCP server, evals, benchmarks (#20) | not started |
| 0.9 | Docs verified and versioned, release candidate, API freeze | not started |
| 1.0 | Freeze held for one RC cycle | not started |

## Policies

**Semver:** from 1.0, breaking changes only in majors. In 0.x, breaking changes may land in a minor and are listed in `CHANGELOG.md` with a migration note.

**Deprecation:** deprecate for at least one minor (JSDoc `@deprecated` plus a migration entry) before removal; runtime warnings where practical.

**Node.js:** every active LTS line is supported and tested in CI; a line is dropped in a minor release after it reaches end of life (currently 22 and 24).

## 1.0 checklist

- [x] Reproducible benchmark script and example results (Express overhead only; Fastify/Nest comparisons not done)
- [ ] Docs site verified and versioned
- [ ] Deprecated exports removed (#17)
- [ ] Optional integrations split (#10)
- [ ] "Production proof" bar defined: number of real services using it (undecided)
- [ ] API freeze held for one release-candidate cycle
