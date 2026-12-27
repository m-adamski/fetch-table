import { describe, expect, it } from "vitest";
import { click, mountTable, query, select, texts } from "../support/mount-table";

const respondWithPage = (page: number, totalPages: number) => async () => Response.json({
    totalRecords: totalPages * 10,
    pagination: { page, pageSize: 10, totalPages },
    data: [],
});

const pages = () => texts("nav > *").slice(1, -1).join(" ");
const button = (text: string) => [ ...document.querySelectorAll<HTMLButtonElement>("nav button") ]
    .find(element => element.textContent === text)!;

describe("Pagination", () => {
    it.each([
        [ 1, 1, "1" ],
        [ 2, 3, "1 2 3" ],
        [ 1, 20, "1 2 3 4 5 .. 20" ],
        [ 10, 20, "1 .. 9 10 11 .. 20" ],
        [ 20, 20, "1 .. 16 17 18 19 20" ],
    ])("should render page %i of %i as: %s", async (page, totalPages, expected) => {
        await mountTable({ backend: respondWithPage(page, totalPages) });

        expect(pages()).toBe(expected);
    });

    it("should mark every skipped page with an ellipsis", async () => {
        for (let total = 1; total <= 15; total++) {
            for (let page = 1; page <= total; page++) {
                await mountTable({ backend: respondWithPage(page, total) });

                const items = pages().split(" ");
                const numbers = items.filter(item => item !== "..").map(Number);
                const expected = numbers.flatMap((number, index) =>
                    index > 0 && number - numbers[index - 1] > 1 ? [ "..", String(number) ] : [ String(number) ]);

                expect(items, `page ${ page } of ${ total }`).toEqual(expected);
                expect(numbers).toEqual(expect.arrayContaining([ 1, page, total ]));
            }
        }
    });

    it("should not skip pages without an ellipsis", async () => {
        await mountTable({ backend: respondWithPage(4, 7) });

        expect(pages()).not.toContain("5 7");
    });

    it("should not render an ellipsis when no page is skipped", async () => {
        await mountTable({ backend: respondWithPage(1, 5) });

        expect(pages()).toBe("1 2 3 4 5");
    });

    it("should render only the previous and next buttons in the simple style", async () => {
        await mountTable({
            customize: ({ components }) => {
                components.pagination.style = "simple";
            },
        });

        expect(texts("nav > *")).toEqual([ "Previous", "Next" ]);
    });

    it("should navigate between pages", async () => {
        const { lastParams } = await mountTable();
        const page = () => lastParams().get("pagination[page]");

        await click("nav button", "Next");
        expect(page()).toBe("2");
        expect(query("tbody td").textContent).toBe("11");

        await click("nav button", "5");
        expect(page()).toBe("5");

        await click("nav button", "Previous");
        expect(page()).toBe("4");
    });

    it("should disable navigation on the edges", async () => {
        await mountTable();

        expect(button("Previous").disabled).toBe(true);
        expect(button("Next").disabled).toBe(false);

        await click("nav button", "10");

        expect(button("Previous").disabled).toBe(false);
        expect(button("Next").disabled).toBe(true);
    });

    it("should return to the first page when the page size changes", async () => {
        const { lastParams } = await mountTable();

        await click("nav button", "3");
        await select(`select[name="ft-size-selector"]`, "50");

        expect(lastParams().get("pagination[page]")).toBe("1");
        expect(lastParams().get("pagination[size]")).toBe("50");
        expect(document.querySelectorAll("tbody tr")).toHaveLength(50);
    });

    it("should describe the current range", async () => {
        await mountTable();
        expect(query("#table").textContent).toContain("1-10 of 95, page 1 of 10");

        await click("nav button", "10");
        expect(query("#table").textContent).toContain("91-95 of 95, page 10 of 10");
    });

    it("should apply active attributes only to the current page", async () => {
        await mountTable({
            customize: config => {
                config.elements!.pagination!.button!.active = { attributes: { "aria-current": "page" } };
            },
        });

        expect(texts("nav [aria-current]")).toEqual([ "1" ]);
    });

    it("should apply attributes of the ellipsis", async () => {
        await mountTable({
            customize: config => {
                config.elements!.pagination!.button!.ellipsis = { attributes: { "aria-hidden": "true" } };
            },
        });

        expect(texts("nav [aria-hidden]")).toEqual([ ".." ]);
    });

    it("should apply the page size changed while data is loading", async () => {
        const { table, lastParams } = await mountTable();

        table.refreshData();
        await select(`select[name="ft-size-selector"]`, "50");

        expect(lastParams().get("pagination[size]")).toBe("50");
        expect(document.querySelectorAll("tbody tr")).toHaveLength(50);
    });
});
