import { describe, expect, it, vi } from "vitest";
import FetchTable from "../../src/index";
import { createConfig } from "../support/config";
import { mountTable, query } from "../support/mount-table";

describe("FetchTable", () => {
    it("should throw when the container does not exist", () => {
        expect(() => new FetchTable("#missing", createConfig())).toThrow("Container element couldn't be found");
    });

    it("should throw when the configuration is invalid", () => {
        document.body.innerHTML = `<div id="table"></div>`;

        const config = createConfig(config => {
            config.ajaxMethod = "PUT" as "GET";
        });

        expect(() => new FetchTable("#table", config)).toThrow("Exception while config validation");
    });

    it("should replace the initial content of the container", async () => {
        await mountTable();

        expect(query("#table").textContent).not.toContain("Loading..");
    });

    it("should not send any request until the data is refreshed", async () => {
        const { requests } = await mountTable();

        expect(requests).toHaveLength(1);

        new FetchTable("#table", createConfig());

        expect(requests).toHaveLength(1);
    });

    it("should render only active components", async () => {
        const { lastParams } = await mountTable({
            customize: ({ components }) => {
                components.search.active = false;
                components.filter!.active = false;
                components.pagination.active = false;
            },
        });

        expect(document.querySelector("table")).not.toBeNull();
        expect(document.querySelector("input, select, nav")).toBeNull();
        expect([...lastParams().keys()]).toEqual([]);
    });

    it("should mount components in existing elements", () => {
        document.body.innerHTML = `<div id="my-search"></div><div id="my-pages"></div><div id="table"></div>`;

        new FetchTable("#table", createConfig(config => {
            config.elements!.search = { container: { querySelector: "#my-search" } };
            config.elements!.pagination!.sizeSelector = { container: { querySelector: "#my-pages" } };
        }));

        expect(document.querySelector("#my-search input")).not.toBeNull();
        expect(document.querySelector("#my-pages select")).not.toBeNull();
        expect(document.querySelector("#table input")).toBeNull();
    });

    it("should notify listeners registered with on()", async () => {
        const { table } = await mountTable();
        const listener = vi.fn();

        table.on("before-data-fetch", listener);
        table.refreshData();

        expect(listener).toHaveBeenCalledOnce();
    });
});
