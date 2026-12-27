import type { ResponseSchema } from "../../src/schema/response";
import { users, type User } from "./users.ts";

interface Query {
    search: string;
    page: number;
    size: number;
    sort: { column: string, direction: string } | null;
    filters: { columnName: string, value: string }[];
}

const DEFAULT_PAGE_SIZE = 10;

/**
 * Reference backend shared by the playground, the functional tests and the E2E tests.
 * It is based on the standard Request / Response objects, so it runs in Node.js as well as in jsdom.
 *
 * The "X-Mock-Status" and "X-Mock-Delay" request headers simulate a failing or a slow server.
 */
export async function handleRequest(request: Request): Promise<Response> {
    const delay = Number(request.headers.get("X-Mock-Delay") ?? 0);
    const status = Number(request.headers.get("X-Mock-Status") ?? 200);

    if (delay > 0) {
        await new Promise(resolve => setTimeout(resolve, delay));
    }

    if (status !== 200) {
        return Response.json({ message: "Simulated error" }, { status });
    }

    const query = request.method === "POST"
        ? parseBody(await request.json())
        : parseSearchParams(new URL(request.url).searchParams);

    return Response.json(queryUsers(query));
}

function parseSearchParams(params: URLSearchParams): Query {
    const sortColumn = params.get("sort[column]");

    return {
        search: params.get("search") ?? "",
        page: Number(params.get("pagination[page]") ?? 1),
        size: Number(params.get("pagination[size]") ?? DEFAULT_PAGE_SIZE),
        sort: sortColumn ? { column: sortColumn, direction: params.get("sort[direction]") ?? "ASC" } : null,
        filters: [ ...params ]
            .filter(([ key ]) => /^filter\[\d+]$/.test(key))
            .map(([ , filter ]) => {
                const separator = filter.indexOf("=");

                return { columnName: filter.slice(0, separator), value: filter.slice(separator + 1) };
            }),
    };
}

function parseBody(body: any): Query {
    return {
        search: body.search ?? "",
        page: body.pagination?.page ?? 1,
        size: body.pagination?.size ?? DEFAULT_PAGE_SIZE,
        sort: body.sort ?? null,
        filters: body.filter ?? [],
    };
}

function queryUsers({ search, page, size, sort, filters }: Query): ResponseSchema {
    const phrase = search.toLowerCase();

    const result = users
        .filter(user => Object.values(user).some(value => value.toLowerCase().includes(phrase)))
        .filter(user => filters.every(({ columnName, value }) => user[columnName as keyof User] === value));

    if (sort !== null) {
        const column = sort.column as keyof User;
        const order = sort.direction === "DESC" ? -1 : 1;

        result.sort((a, b) => order * a[column].localeCompare(b[column], "en", { numeric: true }));
    }

    return {
        totalRecords: result.length,
        pagination: { page, pageSize: size, totalPages: Math.ceil(result.length / size) },
        data: result.slice((page - 1) * size, page * size).map(toRow),
    };
}

function toRow(user: User): ResponseSchema["data"][number] {
    return Object.entries(user).map(([ column, value ]) => ({
        column,
        value: column === "status" ? `<strong>${ value }</strong>` : value,
    }));
}
