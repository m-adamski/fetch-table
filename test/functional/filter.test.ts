import { describe, expect, it } from "vitest";
import { click, mountTable, select, texts } from "../support/mount-table";

const TYPE_FILTER = `select[name="ft-filter-type"]`;
const DEPARTMENT_BUTTONS = "#table > div:first-child button";

describe("Filter", () => {
    it("should render available values preceded by the reset option", async () => {
        await mountTable();

        expect(texts(`${ TYPE_FILTER } option`)).toEqual([ "All", "Member", "Administrator" ]);
        expect(texts(DEPARTMENT_BUTTONS)).toEqual([ "All", "Sales", "Marketing" ]);
    });

    it("should skip filters of columns which are not filterable", async () => {
        await mountTable({
            customize: ({ columns }) => {
                columns.type.filterable = false;
            },
        });

        expect(document.querySelector(TYPE_FILTER)).toBeNull();
    });

    it("should apply and reset a select filter", async () => {
        const { lastParams } = await mountTable();

        await select(TYPE_FILTER, "Administrator");
        expect(lastParams().get("filter[0]")).toBe("type=Administrator");
        expect(new Set(texts("tbody td:nth-child(3)"))).toEqual(new Set([ "Administrator" ]));

        await select(TYPE_FILTER, "ALL");
        expect(lastParams().has("filter[0]")).toBe(false);
    });

    it("should apply and reset a button filter", async () => {
        const { lastParams } = await mountTable();

        await click(DEPARTMENT_BUTTONS, "Marketing");
        expect(lastParams().get("filter[0]")).toBe("department=Marketing");
        expect(new Set(texts("tbody td:nth-child(4)"))).toEqual(new Set([ "Marketing" ]));

        await click(DEPARTMENT_BUTTONS, "All");
        expect(lastParams().has("filter[0]")).toBe(false);
    });

    it("should combine filters", async () => {
        const { lastParams } = await mountTable();

        await select(TYPE_FILTER, "Member");
        await click(DEPARTMENT_BUTTONS, "Sales");

        expect(lastParams().get("filter[0]")).toBe("type=Member");
        expect(lastParams().get("filter[1]")).toBe("department=Sales");
    });

    it("should return to the first page", async () => {
        const { lastParams } = await mountTable();

        await click("nav button", "3");
        await click(DEPARTMENT_BUTTONS, "Sales");

        expect(lastParams().get("pagination[page]")).toBe("1");
    });

    it("should move the active class to the selected button", async () => {
        await mountTable({
            customize: config => {
                config.elements!.filter = {
                    item: { button: { button: { default: { className: "default" }, active: { className: "active" } } } },
                };
            },
        });

        expect(texts("button.active")).toEqual([ "All" ]);

        await click(DEPARTMENT_BUTTONS, "Sales");
        expect(texts("button.active")).toEqual([ "Sales" ]);
    });

    it("should move the active attributes to the selected button", async () => {
        await mountTable({
            customize: config => {
                config.elements!.filter = {
                    item: { button: { button: { active: { attributes: { "aria-pressed": "true" } } } } },
                };
            },
        });

        await click(DEPARTMENT_BUTTONS, "Sales");

        expect(texts("[aria-pressed]")).toEqual([ "Sales" ]);
    });

    it("should apply a select filter changed while data is loading", async () => {
        const { table, lastParams } = await mountTable();

        table.refreshData();
        await select(TYPE_FILTER, "Administrator");

        expect(lastParams().get("filter[0]")).toBe("type=Administrator");
    });

    it("should send a single request when a select filter changes", async () => {
        const { requests } = await mountTable();

        await select(TYPE_FILTER, "Member");

        expect(requests).toHaveLength(2);
    });
});
