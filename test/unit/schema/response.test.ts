import { describe, expect, it } from "vitest";
import { responseSchema } from "../../../src/schema/response";

describe("responseSchema", () => {
    it("should accept a response without pagination", () => {
        const response = { totalRecords: 1, data: [ [ { column: "id", value: "1" } ] ] };

        expect(responseSchema.parse(response)).toEqual(response);
    });

    it("should reject a response without the total number of records", () => {
        expect(responseSchema.safeParse({ data: [] }).success).toBe(false);
    });

    it.each([ "text", "", 0, 1.5, null ])("should accept %j as a cell value", (value) => {
        expect(responseSchema.safeParse({ totalRecords: 1, data: [ [ { column: "id", value } ] ] }).success).toBe(true);
    });

    it("should reject a cell without a value", () => {
        expect(responseSchema.safeParse({ totalRecords: 1, data: [ [ { column: "id" } ] ] }).success).toBe(false);
    });
});
