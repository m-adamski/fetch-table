import { describe, expect, it } from "vitest";
import { configSchema } from "../../../src/schema/config";
import { createConfig } from "../../support/config";

describe("configSchema", () => {
    it("should accept a complete configuration", () => {
        expect(configSchema.safeParse(createConfig()).success).toBe(true);
    });

    it("should apply default values", () => {
        const { debug, ajaxHeaders, ...config } = createConfig();
        const result = configSchema.parse(config);

        expect(result.debug).toBe(false);
        expect(result.ajaxHeaders).toEqual({
            "Content-Type": "application/json",
            "X-Requested-With": "XMLHttpRequest",
            "X-Requested-By": "fetch-table",
        });
    });

    it.each([
        [ "HTTP method", { ajaxMethod: "PUT" } ],
        [ "URL", { ajaxURL: undefined } ],
        [ "column type", { columns: { id: { ...createConfig().columns.id, type: "number" } } } ],
        [ "components", { components: undefined } ],
    ])("should reject an invalid %s", (_, override) => {
        expect(configSchema.safeParse({ ...createConfig(), ...override }).success).toBe(false);
    });
});
