import { describe, expect, it, vi } from "vitest";
import { click, mountTable, query, settle } from "../support/mount-table";

const DEBOUNCE = 500;

function type(value: string): void {
    const input = query<HTMLInputElement>("input");

    input.value = value;
    input.dispatchEvent(new KeyboardEvent("keyup"));
}

async function mountWithFakeTimers() {
    vi.useFakeTimers({ toFake: [ "setTimeout", "clearTimeout" ] });

    return mountTable();
}

describe("Search", () => {
    it("should send a single request after the user stops typing", async () => {
        const { requests, lastParams } = await mountWithFakeTimers();

        type("a");
        vi.advanceTimersByTime(DEBOUNCE - 1);
        type("abigail");
        vi.advanceTimersByTime(DEBOUNCE - 1);
        expect(requests).toHaveLength(1);

        vi.advanceTimersByTime(1);
        await settle();

        expect(requests).toHaveLength(2);
        expect(lastParams().get("search")).toBe("abigail");
    });

    it("should return to the first page", async () => {
        const { lastParams } = await mountWithFakeTimers();

        await click("nav button", "3");
        type("marketing");
        vi.advanceTimersByTime(DEBOUNCE);
        await settle();

        expect(lastParams().get("pagination[page]")).toBe("1");
    });

    // Known bug: the page is always set to 1 when the search query is not empty
    it.fails("should allow navigating between pages of the results", async () => {
        const { lastParams } = await mountWithFakeTimers();

        type("marketing");
        vi.advanceTimersByTime(DEBOUNCE);
        await settle();
        await click("nav button", "Next");

        expect(lastParams().get("pagination[page]")).toBe("2");
    });

    // Known bug: key presses are ignored while data is loading
    it.fails("should not lose text typed while data is loading", async () => {
        const { table, lastParams } = await mountWithFakeTimers();

        table.refreshData();
        type("abigail");
        await settle();
        vi.advanceTimersByTime(DEBOUNCE);
        await settle();

        expect(lastParams().get("search")).toBe("abigail");
    });
});
