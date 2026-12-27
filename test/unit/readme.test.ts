import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { elements } from "../../playground/elements";
import { configSchema } from "../../src/schema/config";
import { createConfig } from "../support/config";

describe("README", () => {
    it("should contain the same Tailwind CSS configuration as the playground", () => {
        const source = readFileSync("playground/elements.ts", "utf8").replace("export const", "const");

        expect(readFileSync("README.md", "utf8")).toContain(source);
    });

    it("should describe only supported elements", () => {
        // Unknown properties are removed by the schema
        expect(configSchema.parse({ ...createConfig(), elements }).elements).toEqual(elements);
    });
});
