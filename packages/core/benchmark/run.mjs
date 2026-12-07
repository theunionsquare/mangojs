#!/usr/bin/env node
// Reproducible micro-benchmark: requests/second and latency of a JSON "hello" endpoint on
//   (a) plain Express, (b) MangoJS ServerBuilder (default security headers etc.) and
//   (c) plain Fastify as a reference for a faster non-Express baseline and (d) NestJS (Express adapter).
// It measures framework overhead on one machine, not real application performance.
// Usage: pnpm build && pnpm benchmark   (env: DURATION=10 CONNECTIONS=64)
import http from "node:http";
import { createRequire } from "node:module";
import { cpus, platform, release } from "node:os";
import autocannon from "autocannon";
import express from "express";
import fastify from "fastify";
import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { Controller, Get, Module } from "@nestjs/common";
import { Builders } from "../dist/index.js";

const duration = Number(process.env.DURATION ?? 10);
const connections = Number(process.env.CONNECTIONS ?? 64);

async function serve(handlerOrApp) {
  const server = http.createServer(handlerOrApp);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}

async function measure(name, target) {
  const { server, url } = await serve(target);
  await autocannon({ url, connections: 8, duration: 2 }); // warm-up
  const r = await autocannon({ url, connections, duration });
  server.close();
  return { name, reqPerSec: Math.round(r.requests.average), latencyP50Ms: r.latency.p50, latencyP99Ms: r.latency.p99, errors: r.errors, non2xx: r.non2xx };
}

const plain = express();
plain.get("/", (_req, res) => res.json({ ok: true }));

const mango = await new Builders.ServerBuilder().expressUse((_req, res) => res.json({ ok: true })).build();

const fast = fastify();
fast.get("/", async () => ({ ok: true }));
await fast.ready();

// NestJS without a TS build step: apply its decorators as plain function calls
class HelloController {
  hello() {
    return { ok: true };
  }
}
Controller("/")(HelloController);
Get("/")(HelloController.prototype, "hello", Object.getOwnPropertyDescriptor(HelloController.prototype, "hello"));
class AppModule {}
Module({ controllers: [HelloController] })(AppModule);
const nest = await NestFactory.create(AppModule, { logger: false });
await nest.init();

const results = [
  await measure("express", plain),
  await measure("mangojs", mango.express.instance),
  await measure("fastify", (req, res) => fast.routing(req, res)),
  await measure("nestjs", nest.getHttpAdapter().getInstance()),
];
console.log(JSON.stringify({
  node: process.version,
  os: `${platform()} ${release()}`,
  cpu: `${cpus()[0].model} x${cpus().length}`,
  duration, connections, results,
  overheadVsExpressPercent: Math.round((1 - results[1].reqPerSec / results[0].reqPerSec) * 100),
  nestVsMangojsRatio: Number((results[3].reqPerSec / results[1].reqPerSec).toFixed(2)),
  fastifyVsMangojsRatio: Number((results[2].reqPerSec / results[1].reqPerSec).toFixed(2)),
}, null, 2));
await nest.close();
await fast.close();
