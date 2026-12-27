import { describe, expect, it, vi } from "vitest";
import Client from "../../../src/modules/client";
import EventDispatcher from "../../../src/modules/event-dispatcher";
import type { ConfigSchema } from "../../../src/schema/config";
import { API_URL, createConfig } from "../../support/config";
import { settle, stubFetch } from "../../support/mount-table";

const EVENTS = [ "before-data-fetch", "data-fetch", "data-fetch-error", "after-data-fetch" ];

function createClient(
    customize?: (config: ConfigSchema) => void,
    backend: () => Promise<Response> = async () => Response.json({ totalRecords: 0, data: [] })
) {
    const requests = stubFetch(backend);
    const dispatcher = new EventDispatcher();
    const events: string[] = [];

    EVENTS.forEach(event => dispatcher.register(event, () => events.push(event)));

    return { client: new Client(createConfig(customize), dispatcher), dispatcher, events, requests };
}

const usePost = (config: ConfigSchema) => {
    config.ajaxMethod = "POST";
};

describe("Client", () => {
    describe("GET requests", () => {
        it("should send the whole state as query parameters", async () => {
            const { client, requests } = createClient();

            client.searchQuery = "";
            client.pagination = { page: 3, pageSize: 20 };
            client.sort = { columnName: "id", direction: "DESC" };
            client.addFilter({ columnName: "type", value: "Member" });
            client.addFilter({ columnName: "department", value: "Sales" });
            client.refresh();
            await settle();

            expect(requests[0].method).toBe("GET");
            expect(Object.fromEntries(new URL(requests[0].url).searchParams)).toEqual({
                "search": "",
                "pagination[page]": "3",
                "pagination[size]": "20",
                "sort[column]": "id",
                "sort[direction]": "DESC",
                "filter[0]": "type=Member",
                "filter[1]": "department=Sales",
            });
        });

        it("should keep the query string of the configured URL", async () => {
            const { client, requests } = createClient(config => {
                config.ajaxURL = `${ API_URL }?tenant=1`;
            });

            client.searchQuery = "foo";
            client.refresh();
            await settle();

            expect(Object.fromEntries(new URL(requests[0].url).searchParams)).toEqual({ tenant: "1", search: "foo" });
        });
    });

    describe("POST requests", () => {
        it("should send the whole state as JSON", async () => {
            const { client, requests } = createClient(usePost);

            client.pagination = { page: 3, pageSize: 20 };
            client.sort = { columnName: "id", direction: "DESC" };
            client.addFilter({ columnName: "type", value: "Member" });
            client.refresh();
            await settle();

            expect(requests[0].method).toBe("POST");
            expect(requests[0].url).toBe(API_URL);
            expect(await requests[0].json()).toEqual({
                pagination: { page: 3, size: 20 },
                sort: { column: "id", direction: "DESC" },
                filter: [ { columnName: "type", value: "Member" } ],
            });
        });

        it("should send an empty object when there is no state", async () => {
            const { client, requests } = createClient(usePost);

            client.refresh();
            await settle();

            expect(await requests[0].json()).toEqual({});
        });

        it("should send the selected page while searching", async () => {
            const { client, requests } = createClient(usePost);

            client.searchQuery = "foo";
            client.pagination = { page: 2, pageSize: 10 };
            client.refresh();
            await settle();

            expect(await requests[0].json()).toEqual({ search: "foo", pagination: { page: 2, size: 10 } });
        });
    });

    it("should send the configured headers", async () => {
        const { client, requests } = createClient(config => {
            config.ajaxHeaders = { "X-Custom": "value" };
        });

        client.refresh();
        await settle();

        expect(requests[0].headers.get("X-Custom")).toBe("value");
    });

    it("should allow listeners to modify the request before it is sent", async () => {
        const { client, dispatcher, requests } = createClient();

        dispatcher.register("before-data-fetch", (request: Request) => request.headers.set("X-Token", "secret"));
        client.refresh();
        await settle();

        expect(requests[0].headers.get("X-Token")).toBe("secret");
    });

    describe("events", () => {
        it("should dispatch events of a successful request in order", async () => {
            const { client, dispatcher, events } = createClient();
            const listener = vi.fn();

            dispatcher.register("data-fetch", listener);
            client.refresh();
            await settle();

            expect(events).toEqual([ "before-data-fetch", "data-fetch", "after-data-fetch" ]);
            expect(listener).toHaveBeenCalledWith({ totalRecords: 0, data: [] });
        });

        it.each([
            [ "the network fails", async () => { throw new TypeError("Failed to fetch"); } ],
            [ "the response is not a valid JSON", async () => new Response("<html>") ],
            [ "the response does not match the schema", async () => Response.json({ rows: [] }) ],
        ])("should report an error when %s", async (_, backend) => {
            const { client, events } = createClient(undefined, backend);

            client.refresh();
            await settle();

            expect(events).toEqual([ "before-data-fetch", "data-fetch-error", "after-data-fetch" ]);
        });

        it("should report an error when the server responds with an error status", async () => {
            const { client, events } = createClient(undefined, async () => Response.json({}, { status: 500 }));

            client.refresh();
            await settle();

            expect(events).toEqual([ "before-data-fetch", "data-fetch-error", "after-data-fetch" ]);
        });
    });

    it("should ignore the response of an outdated request", async () => {
        const responses: ((response: Response) => void)[] = [];
        const { client, dispatcher, events } = createClient(undefined, () => new Promise(resolve => responses.push(resolve)));
        const listener = vi.fn();

        dispatcher.register("data-fetch", listener);
        client.refresh();
        client.refresh();
        responses[1](Response.json({ totalRecords: 2, data: [] }));
        await settle();
        responses[0](Response.json({ totalRecords: 1, data: [] }));
        await settle();

        expect(listener.mock.calls).toEqual([ [ { totalRecords: 2, data: [] } ] ]);
        expect(events).toEqual([ "before-data-fetch", "before-data-fetch", "data-fetch", "after-data-fetch" ]);
    });

    it("should return to the first page only when the search query changes", () => {
        const { client } = createClient();

        client.pagination = { page: 3, pageSize: 10 };
        client.searchQuery = "";
        expect(client.pagination.page).toBe(3);

        client.searchQuery = "foo";
        expect(client.pagination.page).toBe(1);
    });

    describe("filters", () => {
        it("should reject a filter for an unknown column", () => {
            const { client } = createClient();

            expect(() => client.addFilter({ columnName: "unknown", value: "1" })).toThrow("does not exist");
        });

        it("should replace an existing filter only when requested", () => {
            const { client } = createClient();

            client.addFilter({ columnName: "type", value: "Member" });

            expect(() => client.addFilter({ columnName: "type", value: "Administrator" })).toThrow("already exists");

            client.addFilter({ columnName: "type", value: "Administrator" }, true);

            expect(client.filters).toEqual([ { columnName: "type", value: "Administrator" } ]);
        });

        it("should remove only the filter of the given column", () => {
            const { client } = createClient();

            client.addFilter({ columnName: "type", value: "Member" });
            client.addFilter({ columnName: "department", value: "Sales" });
            client.removeFilter("type");
            client.removeFilter("id");

            expect(client.filters).toEqual([ { columnName: "department", value: "Sales" } ]);
        });
    });
});
