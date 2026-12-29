import { describe, expect, it } from "vitest";
import { getValueAtPath } from "./path.js";
import { isTainted } from "./tainted.js";

describe("isTainted", () => {
	it.each([
		{ value: true, expected: true },
		{ value: false, expected: false },
		{ value: undefined, expected: false },
		{ value: null, expected: false },
		{ value: {}, expected: false },
		{ value: { year: true }, expected: true },
		{ value: { year: false, month: false }, expected: false },
		{ value: { nested: { value: true } }, expected: true },
		{ value: [{ value: false }, { value: true }], expected: true },
	])("returns $expected for a taint subtree", ({ value, expected }) => {
		expect(isTainted(value)).toBe(expected);
	});

	it("recognizes taint nested inside an arbitrary form value", () => {
		const tainted = {
			date: { year: true },
			other: true,
		};

		expect(isTainted(getValueAtPath("date", tainted))).toBe(true);
		expect(isTainted(getValueAtPath("missing", tainted))).toBe(false);
	});
});
