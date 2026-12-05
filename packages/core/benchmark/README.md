# Benchmark

`pnpm build && pnpm --filter @theunionsquare/mangojs-core benchmark` runs [autocannon](https://github.com/mcollina/autocannon)
against a JSON `GET /` endpoint served by (a) plain Express, (b) the MangoJS `ServerBuilder` with its default
middleware (security headers etc.) (c) plain Fastify as a non-Express reference and (d) NestJS on its Express adapter. Options: `DURATION` (seconds, default 10), `CONNECTIONS` (default 64).

It measures **framework overhead on one machine**, not application performance: your database, auth and business
logic dominate real services. MangoJS is built on Express, so it cannot be faster than Express; routing is Express's.

## Example results (indicative only)

Three 5-second runs on a shared 4-vCPU cloud VM (Xeon 2.1 GHz, Node 22.23.5, Linux 6.18). Shared VMs are noisy:

| Run | Express req/s | MangoJS req/s | Overhead |
|-----|---------------|---------------|----------|
| 1 | 15,320 | 11,620 | 24% |
| 2 | 15,608 | 13,860 | 11% |
| 3 | 14,802 | 13,028 | 12% |

Latency p50 was 3-4 ms and p99 8-11 ms on both. Run it on your own hardware before drawing conclusions.

Fastify reference (one 4-second run, same VM): Express 14,292 req/s, MangoJS 13,164 req/s (8% overhead), Fastify 41,064 req/s,
about 3x MangoJS. This is expected: MangoJS inherits Express's request pipeline and does not claim to compete with Fastify on raw
throughput. 
NestJS (Express adapter, controller built without a TS step) in a later 4-second run on the same VM: Express 14,452 req/s, MangoJS 12,884, Fastify 41,232, NestJS 11,588 (about 0.9x MangoJS). One hello endpoint says nothing about real applications.
