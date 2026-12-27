import { describe, expect, it } from "vitest";
import { selectElement } from "../../../src/utils/select-element";

describe("selectElement", () => {
    it("should return the matching element", () => {
        document.body.innerHTML = `<div id="target"></div>`;

        expect(selectElement("#target")).toBe(document.getElementById("target"));
    });

    it("should return null when nothing matches", () => {
        expect(selectElement("#missing")).toBeNull();
    });

    it.each([ null, undefined, "" ])("should return null for an empty selector (%s)", (selector) => {
        expect(selectElement(selector)).toBeNull();
    });
});
