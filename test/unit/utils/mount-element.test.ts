import { beforeEach, describe, expect, it } from "vitest";
import { mountElement } from "../../../src/utils/mount-element";

describe("mountElement", () => {
    let parent: HTMLElement;

    beforeEach(() => {
        document.body.innerHTML = `<div id="existing" class="original"></div><div id="parent"></div>`;
        parent = document.getElementById("parent")!;
    });

    it("should create an element and append it to the parent", () => {
        const element = mountElement(parent, "nav", { className: "flex", attributes: { "data-test": "value" } }, { title: "Pages" });

        expect(parent.lastElementChild).toBe(element);
        expect(element.outerHTML).toBe(`<nav class="flex" data-test="value" title="Pages"></nav>`);
    });

    it("should return the existing element without changing it", () => {
        const element = mountElement(parent, "div", { querySelector: "#existing", className: "flex" });

        expect(element).toBe(document.getElementById("existing"));
        expect(element.className).toBe("original");
        expect(parent.childElementCount).toBe(0);
    });

    it("should create an element when the query selector does not match", () => {
        expect(mountElement(parent, "div", { querySelector: "#missing" }).parentElement).toBe(parent);
    });

    it("should create an element without any options", () => {
        expect(mountElement(parent, "div", undefined).outerHTML).toBe("<div></div>");
    });
});
