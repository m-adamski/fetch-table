import { describe, expect, it, vi } from "vitest";
import { click, mountTable, query, select, settle } from "../support/mount-table";

const SIZE_SELECTOR = `select[name="ft-size-selector"]`;
const TYPE_FILTER = `select[name="ft-filter-type"]`;
const DEPARTMENT_BUTTONS = "#table > div:first-child button";

const search = async (value: string) => {
    vi.useFakeTimers({ toFake: [ "setTimeout", "clearTimeout" ] });

    query<HTMLInputElement>("input").value = value;
    query("input").dispatchEvent(new KeyboardEvent("keyup"));
    vi.advanceTimersByTime(500);
    await settle();
};

// The data of events is a part of the public API described in README
describe("Events", () => {
    it.each([
        [ "search-change", () => search("john"), "john" ],
        [ "sort-change", () => click("th", "ID"), { columnName: "id", direction: "ASC" } ],
        [ "filter-value-change", () => select(TYPE_FILTER, "Member"), { columnName: "type", value: "Member" } ],
        [ "filter-value-change", () => select(TYPE_FILTER, "ALL"), null ],
        [ "filter-value-change", () => click(DEPARTMENT_BUTTONS, "Sales"), { columnName: "department", value: "Sales" } ],
        [ "filter-value-change", () => click(DEPARTMENT_BUTTONS, "All"), null ],
        [ "pagination-change", () => click("nav button", "3"), { page: 3, pageSize: 10 } ],
        [ "pagination-change", () => click("nav button", "Next"), { page: 2, pageSize: 10 } ],
        [ "pagination-size-change", () => select(SIZE_SELECTOR, "50"), { page: 1, pageSize: 50 } ],
    ])("should dispatch %s before the request is sent", async (event, action, data) => {
        const { table } = await mountTable();
        const calls: unknown[][] = [];

        table.on(event, (value) => calls.push([ event, value ]));
        table.on("before-data-fetch", (request) => calls.push([ "before-data-fetch", request instanceof Request ]));
        await action();

        expect(calls).toEqual([ [ event, data ], [ "before-data-fetch", true ] ]);
    });

    it("should not dispatch events of user actions when the state is changed from the code", async () => {
        const { table, lastParams } = await mountTable();
        const listener = vi.fn();

        [ "search-change", "sort-change", "filter-value-change", "pagination-change", "pagination-size-change" ]
            .forEach(event => table.on(event, listener));

        table.client.searchQuery = "john";
        table.client.sort = { columnName: "id", direction: "DESC" };
        table.client.addFilter({ columnName: "type", value: "Member" }, true);
        table.client.pagination = { page: 1, pageSize: 20 };
        table.refreshData();
        await settle();

        expect(listener).not.toHaveBeenCalled();
        expect(Object.fromEntries(lastParams())).toEqual({
            "search": "john",
            "pagination[page]": "1",
            "pagination[size]": "20",
            "sort[column]": "id",
            "sort[direction]": "DESC",
            "filter[0]": "type=Member",
        });
    });

    it("should keep the previous data when loading fails", async () => {
        let isFailing = false;
        const { table } = await mountTable({
            backend: async () => isFailing ? Response.json({}, { status: 500 }) : Response.json({
                totalRecords: 1,
                pagination: { page: 1, pageSize: 10, totalPages: 1 },
                data: [ [ "id", "firstName", "type", "department", "status" ].map(column => ({ column, value: "previous" })) ],
            }),
        });
        const listener = vi.fn();

        isFailing = true;
        table.on("data-fetch-error", listener);
        table.refreshData();
        await settle();

        expect(listener).toHaveBeenCalledWith({ error: expect.any(Error) });
        expect(query("tbody td").textContent).toBe("previous");
    });
});
