import { test } from "node:test";
import assert from "node:assert/strict";
import { calc1099, calcW2, grossFor, incomeTax } from "./tax.ts";

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1, `${a} != ${b}`);

test("federal brackets", () => {
  close(incomeTax(0, "single"), 0);
  close(incomeTax(52_025, "single"), 1_280 + 4_707);
});

test("SE tax on $80k gross, $10k expenses", () => {
  const r = calc1099(80_000, 10_000, 0, "single");
  close(r.seBase, 64_645);
  close(r.seTax, 9_890.69);
  close(r.taxable, (70_000 - 4_945.34 - 16_600) * 0.8);
});

test("limits: wage base, $400 floor, losses", () => {
  close(calc1099(400_000, 0, 0, "single").socialSecurity, 192_300 * 0.124);
  assert.equal(calc1099(300, 0, 0, "single").seTax, 0);
  assert.equal(calc1099(1_000, 5_000, 0.05, "single").total, 0);
});

test("W-2 FICA and reverse solve", () => {
  close(calcW2(100_000, 0, "single").fica, 7_650);
  const gross = grossFor(60_000, 5_000, 0.05, "single");
  close(calc1099(gross, 5_000, 0.05, "single").takeHome, 60_000);
});
