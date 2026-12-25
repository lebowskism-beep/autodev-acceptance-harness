import test from "node:test";
import assert from "node:assert/strict";

test("Node test runner executes in the synthetic acceptance repository", () => {
  assert.equal(1 + 1, 2);
});

test("task identifier is available to the isolated process", () => {
  assert.match(process.env.TASK_ID ?? "", /^[A-Za-z0-9._-]{1,64}$/);
});
