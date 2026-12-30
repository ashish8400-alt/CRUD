import { test, expect } from "@jest/globals";
import { calculateSkip } from "../utils/pagination.js";

test("First page should skip 0 tasks", () => {
    expect(calculateSkip(1, 10)).toBe(0);
});

test("Second page should skip 10 tasks", () => {
    expect(calculateSkip(2, 10)).toBe(10);
});

test("Third page should skip 20 tasks", () => {
    expect(calculateSkip(3, 10)).toBe(20);
});