import { test } from "node:test";
import assert from "node:assert/strict";
import { daysTogether } from "./util.js";

test("counts whole days since the anniversary", () => {
  assert.equal(daysTogether("2021-06-12", new Date("2021-06-22T05:00:00Z")), 10);
});

test("returns 0 on the anniversary day itself", () => {
  assert.equal(daysTogether("2021-06-12", new Date("2021-06-12T23:59:00Z")), 0);
});

test("never returns a negative count for future dates", () => {
  assert.equal(daysTogether("2999-01-01", new Date("2021-06-12T00:00:00Z")), 0);
});

test("handles invalid input defensively", () => {
  assert.equal(daysTogether("not-a-date", new Date("2021-06-12T00:00:00Z")), 0);
});
