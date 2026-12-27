/**
 * Verifies type declarations distributed to users, in the strictest module resolution mode.
 * This file is only compiled, never executed. Run "pnpm build" first to check the current code.
 */
import FetchTable from "@m-adamski/fetch-table";

const column = { type: "text", label: "Name", sortable: true, searchable: true, filterable: true } as const;
const components = {
    search: { active: true },
    pagination: { active: true, pageSize: 10, availableSizes: [ 10, 20 ], style: "simple" as const },
};

const fetchTable = new FetchTable("#table", { ajaxURL: "/", ajaxMethod: "GET", columns: { name: column }, components });

// @ts-expect-error Unsupported HTTP method
new FetchTable("#table", { ajaxURL: "/", ajaxMethod: "PUT", columns: { name: column }, components });

// @ts-expect-error Misspelled property of a column
new FetchTable("#table", { ajaxURL: "/", ajaxMethod: "GET", columns: { name: { ...column, clasName: "flex" } }, components });

// @ts-expect-error Missing URL
new FetchTable("#table", { ajaxMethod: "GET", columns: { name: column }, components });

fetchTable.client.sort = { columnName: "name", direction: "DESC" };

// @ts-expect-error Unsupported direction
fetchTable.client.sort = { columnName: "name", direction: "down" };

// @ts-expect-error The configuration is typed, so the URL is not a number
const url: number = fetchTable.config.ajaxURL;
