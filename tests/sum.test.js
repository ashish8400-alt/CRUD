import { test, expect } from "@jest/globals";
import sum from "../utils/sum.js";

test("Addition should work", () => {
    expect(sum(2, 3)).toBe(5);
});

test("Result should be positive", () => {
    expect(sum(2, 3)).toBeTruthy();
});

test("Result should not be null", () => {
    expect(sum(2, 3)).not.toBeNull();
});