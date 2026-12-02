import { test } from "node:test";
import assert from "node:assert/strict";
import { isWeekend, planWeek, totalMinutes } from "../src/planner.js";

const session = (day, client, minutes = 60) => ({ day, client, minutes });

test("weekend detection", () => {
  assert.equal(isWeekend("Saturday"), true);
  assert.equal(isWeekend("Sunday"), true);
  assert.equal(isWeekend("Wednesday"), false);
});

test("sessions land on their requested days", () => {
  const { plan } = planWeek([session("Monday", "Dana"), session("Thursday", "Lena")]);
  assert.deepEqual(plan.Monday.map((s) => s.client), ["Dana"]);
  assert.deepEqual(plan.Thursday.map((s) => s.client), ["Lena"]);
});

test("weekend sessions are skipped by default", () => {
  const { scheduled, skipped } = planWeek([session("Saturday", "Dana")]);
  assert.equal(scheduled.length, 0);
  assert.equal(skipped, 1);
});

test("weekend sessions are kept when allowed", () => {
  const { scheduled } = planWeek([session("Saturday", "Dana")], { allowWeekends: true });
  assert.equal(scheduled.length, 1);
});

test("a day holds at most maxPerDay sessions", () => {
  const { plan, skipped } = planWeek([session("Tuesday", "A"), session("Tuesday", "B"), session("Tuesday", "C")], { maxPerDay: 2 });
  assert.equal(plan.Tuesday.length, 2);
  assert.equal(skipped, 1);
});

test("excluded days are skipped", () => {
  const { plan } = planWeek([session("Friday", "A")], { excludedDays: ["Friday"] });
  assert.equal(plan.Friday.length, 0);
});

test("unknown days throw", () => {
  assert.throws(() => planWeek([session("Someday", "A")]), /Unknown day/);
});

test("total minutes sum every scheduled session", () => {
  const { plan } = planWeek([session("Monday", "A", 45), session("Monday", "B", 30)]);
  assert.equal(totalMinutes(plan), 75);
});

test("business days exclude weekends and unknown days", async () => {
  const { isBusinessDay } = await import("../src/planner.js");
  assert.equal(isBusinessDay("Monday"), true);
  assert.equal(isBusinessDay("Sunday"), false);
  assert.equal(isBusinessDay("Someday"), false);
});
