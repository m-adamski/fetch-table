import { describe, expect, it } from "vitest";
import { click, mountTable, query, settle, texts } from "../support/mount-table";

const respondWith = (value: string | number | null, className?: string) => async () => Response.json({
    totalRecords: 1,
    pagination: { page: 1, pageSize: 10, totalPages: 1 },
    data: [ [ "id", "firstName", "type", "department", "status" ].map(column => ({ column, value, className })) ],
});

const emptyResponse = async () => Response.json({
    totalRecords: 0,
    pagination: { page: 1, pageSize: 10, totalPages: 0 },
    data: [],
});

describe("Table", () => {
    it("should render headers and cells in the order of the configured columns", async () => {
        await mountTable();

        expect(texts("th")).toEqual([ "ID", "First name", "Account type", "Department", "Status" ]);
        expect(document.querySelectorAll("tbody tr")).toHaveLength(10);
        expect(texts("tbody tr:first-child td")).toEqual([ "1", "Abigail", "Administrator", "Sales", "Inactive" ]);
    });

    it("should render HTML only in columns of the html type", async () => {
        await mountTable({ backend: respondWith("<b>value</b>") });

        expect(query("tbody td:first-child").children).toHaveLength(0);
        expect(query("tbody td:first-child").textContent).toBe("<b>value</b>");
        expect(query("tbody td:last-child").innerHTML).toBe("<b>value</b>");
    });

    it.each([
        [ 0, "0" ],
        [ 1.5, "1.5" ],
        [ null, "" ],
    ])("should render %j as \"%s\" in text and html columns", async (value, expected) => {
        await mountTable({ backend: respondWith(value) });

        expect(texts("tbody td")).toEqual(Array(5).fill(expected));
    });

    it("should apply configured classes and attributes", async () => {
        await mountTable({
            customize: config => {
                config.elements!.table!.table = { className: "w-full", attributes: { "data-testid": "users" } };
                config.elements!.table!.tableBody = { tableCell: { className: "px-3" } };
            },
        });

        expect(query("table").className).toBe("w-full");
        expect(query("table").dataset.testid).toBe("users");
        expect(query("tbody td").className).toBe("px-3");
    });

    it("should apply column classes separately to the header and to cells", async () => {
        await mountTable({
            customize: config => {
                config.columns.id.className = "header";
                config.columns.id.cellClassName = "cell";
                config.elements!.table!.tableHead = { tableCell: { className: "default-header" } };
                config.elements!.table!.tableBody = { tableCell: { className: "default-cell" } };
            },
        });

        expect([ ...document.querySelectorAll("th") ].slice(0, 2).map(cell => cell.className)).toEqual([ "header", "default-header" ]);
        expect([ ...document.querySelectorAll("tbody tr:first-child td") ].slice(0, 2).map(cell => cell.className)).toEqual([ "cell", "default-cell" ]);
    });

    it("should prefer the cell class from the response", async () => {
        await mountTable({
            backend: respondWith("value", "font-bold"),
            customize: config => {
                config.columns.id.cellClassName = "text-right";
                config.elements!.table!.tableBody = { tableCell: { className: "px-3" } };
            },
        });

        expect(query("tbody td").className).toBe("font-bold");
    });

    it("should replace rows after a refresh", async () => {
        const { table } = await mountTable();

        table.refreshData();
        await settle();

        expect(document.querySelectorAll("tbody tr")).toHaveLength(10);
    });

    it("should render the placeholder when there is no data", async () => {
        await mountTable({ backend: emptyResponse });

        expect(texts("tbody td")).toEqual([ "No data available" ]);
    });

    it("should stretch the placeholder across all columns", async () => {
        await mountTable({ backend: emptyResponse });

        expect(query<HTMLTableCellElement>("tbody td").colSpan).toBe(5);
    });

    describe("sorting", () => {
        it("should toggle the direction and start with ASC for another column", async () => {
            const { lastParams } = await mountTable();
            const sort = () => [ lastParams().get("sort[column]"), lastParams().get("sort[direction]") ];

            await click("th", "ID");
            expect(sort()).toEqual([ "id", "ASC" ]);

            await click("th", "ID");
            expect(sort()).toEqual([ "id", "DESC" ]);
            expect(query("tbody td").textContent).toBe("95");

            await click("th", "First name");
            expect(sort()).toEqual([ "firstName", "ASC" ]);
        });

        it("should mark the sorted column", async () => {
            const { table } = await mountTable();
            const indicators = () => [ ...document.querySelectorAll("th") ].map(header => header.getAttribute("aria-sort"));

            expect(indicators()).toEqual([ "none", "none", "none", "none", null ]);

            await click("th", "ID");
            expect(indicators()).toEqual([ "ascending", "none", "none", "none", null ]);

            await click("th", "ID");
            expect(indicators()).toEqual([ "descending", "none", "none", "none", null ]);

            await click("th", "First name");
            expect(indicators()).toEqual([ "none", "ascending", "none", "none", null ]);

            table.client.sort = null;
            table.refreshData();
            expect(indicators()).toEqual([ "none", "none", "none", "none", null ]);
        });

        it("should continue from the sort set by the client", async () => {
            const { table, lastParams } = await mountTable();

            table.client.sort = { columnName: "id", direction: "ASC" };
            table.refreshData();
            await settle();
            expect(query("th").getAttribute("aria-sort")).toBe("ascending");

            await click("th", "ID");
            expect(lastParams().get("sort[direction]")).toBe("DESC");
        });

        it.each([ "Enter", " " ])("should sort with the \"%s\" key", async (key) => {
            const { requests, lastParams } = await mountTable();
            const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });

            query("th").dispatchEvent(event);
            await settle();

            expect(event.defaultPrevented).toBe(true);
            expect(requests).toHaveLength(2);
            expect(lastParams().get("sort[column]")).toBe("id");
        });

        it("should ignore other keys, repeated keys and keys pressed inside of the label", async () => {
            const { requests } = await mountTable({
                customize: ({ columns }) => {
                    columns.id.label = `<a href="#">ID</a>`;
                },
            });

            query("th").dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
            query("th").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", repeat: true }));
            query("th a").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
            await settle();

            expect(requests).toHaveLength(1);
        });

        it("should allow focusing only sortable columns", async () => {
            await mountTable();

            expect([ ...document.querySelectorAll("th") ].map(header => header.tabIndex)).toEqual([ 0, 0, 0, 0, -1 ]);
        });

        it("should ignore columns which are not sortable", async () => {
            const { requests } = await mountTable();

            await click("th", "Status");

            expect(requests).toHaveLength(1);
        });

        it("should ignore clicks while data is loading", async () => {
            const { table, requests } = await mountTable();

            table.refreshData();
            await click("th", "ID");

            expect(requests).toHaveLength(2);
        });
    });

    it("should stay usable after the server responds with an error", async () => {
        let status = 500;
        const { requests } = await mountTable({
            backend: async () => status === 200 ? emptyResponse() : Response.json({}, { status }),
        });

        status = 200;
        await click("th", "ID");

        expect(requests).toHaveLength(2);
    });
});
