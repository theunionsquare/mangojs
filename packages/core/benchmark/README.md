# Benchmark

`pnpm build && pnpm --filter @theunionsquare/mangojs-core benchmark` runs [autocannon](https://github.com/mcollina/autocannon)
against a JSON `GET /` endpoint served by (a) plain Express and (b) the MangoJS `ServerBuilder` with its default
middleware (security headers etc.). Options: `DURATION` (seconds, default 10), `CONNECTIONS` (default 64).

It measures **framework overhead on one machine**, not application performance: your database, auth and business
logic dominate real services. MangoJS is built on Express, so it cannot be faster than Express; routing is Express's.

## Example results (indicative only)

Three 5-second runs on a shared 4-vCPU cloud VM (Xeon 2.1 GHz, Node 22.23.5, Linux 6.18). Shared VMs are noisy:

| Run | Express req/s | MangoJS req/s | Overhead |
|-----|---------------|---------------|----------|
| 1 | 15,320 | 11,620 | 24% |
| 2 | 15,608 | 13,860 | 11% |
| 3 | 14,802 | 13,028 | 12% |

Latency p50 was 3-4 ms and p99 8-11 ms on both. Run it on your own hardware before drawing conclusions; Fastify and
NestJS comparisons are not included.
