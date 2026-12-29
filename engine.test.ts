import { test, expect } from "vitest";
import { mono, pack } from "./engine";
test("9x2 MSB y relleno independiente", () =>
  expect([
    ...pack(
      Uint8Array.of(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0),
      9,
    ),
  ]).toEqual([128, 128, 65, 0]));
test("umbral inclusivo e inversión", () => {
  const a = Uint8ClampedArray.of(128, 128, 128, 255, 0, 0, 0, 255);
  expect([...mono(a, 128, false)]).toEqual([1, 0]);
  expect([...mono(a, 128, true)]).toEqual([0, 1]);
});
