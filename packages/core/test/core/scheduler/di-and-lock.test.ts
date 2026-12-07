import "reflect-metadata";
import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { Container as InversifyContainer, inject, injectable } from "inversify";
import { Builders, Container, Schedule, Scheduler } from "../../../dist/index.js";

const { ScheduleRegistry, ScheduledTask } = Scheduler;
const { ContainerBuilder, ContainerRegistry } = Container;
const CLOCK = Symbol.for("test:clock");

afterEach(() => ContainerRegistry.reset());

/** A task whose constructor needs CLOCK (decorators applied as functions). */
function makeInjectedTask(name: string, seen: string[]) {
  class InjectedTask extends ScheduledTask {
    clock: { now(): string };
    constructor(clock: { now(): string }) { super(); this.clock = clock; }
    run() { seen.push(this.clock.now()); }
  }
  inject(CLOCK)(InjectedTask, undefined, 0);
  injectable()(InjectedTask);
  Schedule("0 0 1 1 *", { name, runOnStart: true })(InjectedTask);
  return InjectedTask;
}

const tick = (ms = 50) => new Promise((r) => setTimeout(r, ms));

test("ScheduleRegistry resolves tasks from the container, so @inject works (#19)", async () => {
  const seen: string[] = [];
  const c = new InversifyContainer();
  c.bind(CLOCK).toConstantValue({ now: () => "injected" });
  const reg = new ScheduleRegistry().setContainer(c);
  reg.register(makeInjectedTask("di-registry", seen) as any);
  reg.start("di-registry");
  await tick();
  reg.stopAll();
  assert.deepEqual(seen, ["injected"]);
});

test("ServerBuilder.setTasks resolves tasks from the default container (#19)", async () => {
  const seen: string[] = [];
  ContainerBuilder.create().bind(CLOCK).toValue({ now: () => "server" }).build();
  const builder = await new Builders.ServerBuilder()
    .setRoutes([])
    .setTasks([makeInjectedTask("di-server", seen) as any])
    .build();
  await tick();
  await builder.shutdown();
  assert.deepEqual(seen, ["server"]);
});

test("WorkerBuilder.setTasks runs tasks with DI; setGracefulShutdown(false) installs no signal handlers (#18, #19)", async () => {
  const seen: string[] = [];
  const calls: string[] = [];
  const c = new InversifyContainer();
  c.bind(CLOCK).toConstantValue({ now: () => "worker" });
  const before = process.listenerCount("SIGTERM");
  const worker = await new Builders.WorkerBuilder()
    .setRedisConfig({ host: "127.0.0.1", port: 1 })
    .setContainer(c)
    .setTasks([makeInjectedTask("di-worker", seen) as any])
    .setGracefulShutdown(false)
    .onShutdown(() => { calls.push(`hook:${worker.getScheduleRegistry()!.getTasks()[0].status}`); })
    .build();
  worker.run();
  await tick();
  assert.equal(process.listenerCount("SIGTERM"), before);
  assert.deepEqual(seen, ["worker"]);
  await worker.shutdown();
  assert.deepEqual(calls, ["hook:stopped"]);
});

test("a task lock makes each tick run on one instance only (#19)", async () => {
  const taken = new Set<string>();
  const lock = {
    async acquire(key: string) {
      if (taken.has(key)) return false;
      taken.add(key);
      return true;
    },
  };
  const runs: string[] = [];
  const registries = ["a", "b", "c"].map((instance) => {
    class EverySecond extends ScheduledTask {
      run() { runs.push(instance); }
    }
    Schedule("* * * * * *", { name: "every-second" })(EverySecond);
    const reg = new ScheduleRegistry().setLock(lock);
    reg.register(EverySecond as any);
    reg.startAll();
    return reg;
  });
  await tick(2200);
  registries.forEach((r) => r.stopAll());
  assert.ok(taken.size >= 1, "no tick fired");
  assert.equal(runs.length, taken.size, `runs ${runs.length} for ${taken.size} ticks`);
});

test("lock: false opts a task out; a failing lock skips the run", async () => {
  let runs = 0;
  class Unlocked extends ScheduledTask { run() { runs++; } }
  Schedule("* * * * * *", { name: "unlocked", lock: false })(Unlocked);
  class Locked extends ScheduledTask { run() { runs += 100; } }
  Schedule("* * * * * *", { name: "locked" })(Locked);
  const reg = new ScheduleRegistry().setLock({ async acquire() { throw new Error("redis down"); } });
  reg.register(Unlocked as any);
  reg.register(Locked as any);
  reg.startAll();
  await tick(1200);
  reg.stopAll();
  assert.ok(runs >= 1 && runs < 100, `runs=${runs}`);
});
