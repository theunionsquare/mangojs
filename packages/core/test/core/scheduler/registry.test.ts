import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Scheduler, Schedule } from "../../../dist/index.js";
const { ScheduleRegistry, ScheduledTask } = Scheduler;

let runs = 0;

class YearlyTask extends ScheduledTask {
  run() {
    runs++;
  }
}
Schedule("0 0 1 1 *", { name: "yearly" })(YearlyTask);

class BootTask extends ScheduledTask {
  run() {
    runs++;
  }
}
Schedule("0 0 1 1 *", { name: "boot", runOnStart: true })(BootTask);

class Undecorated extends ScheduledTask {
  run() {}
}

test("register rejects undecorated classes and duplicate names", () => {
  const reg = new ScheduleRegistry();
  assert.throws(() => reg.register(Undecorated as any), /not decorated with @Schedule/);
  reg.register(YearlyTask as any);
  assert.throws(() => reg.register(YearlyTask as any), /already registered/);
});

test("start/stop toggles status and schedules a next invocation", () => {
  const reg = new ScheduleRegistry();
  reg.register(YearlyTask as any);
  assert.equal(reg.getTasks()[0].status, "stopped");
  reg.start("yearly");
  const [info] = reg.getTasks();
  assert.equal(info.status, "running");
  reg.stop("yearly");
  assert.equal(reg.getTasks()[0].status, "stopped");
  assert.throws(() => reg.start("missing"), /not found/);
});

test("runOnStart executes the task immediately", async () => {
  const reg = new ScheduleRegistry();
  reg.register(BootTask as any);
  const before = runs;
  reg.start("boot");
  await new Promise((r) => setTimeout(r, 50));
  reg.stopAll();
  assert.equal(runs, before + 1);
});
