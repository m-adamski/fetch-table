import { setImmediate } from "node:timers/promises";
import { vi } from "vitest";
import FetchTable from "../../src/index";
import type { ConfigSchema } from "../../src/schema/config";
import { createConfig } from "./config";
import { handleRequest } from "./mock-api";

/**
 * Waits until pending requests are processed. Independent of the timers mocked by Vitest.
 */
export async function settle(): Promise<void> {
    for (let i = 0; i < 20; i++) {
        await setImmediate();
    }
}

/**
 * Replaces the global fetch function and records every request sent by the library.
 */
export function stubFetch(backend: (request: Request) => Promise<Response> = handleRequest) {
    const requests: Request[] = [];

    vi.stubGlobal("fetch", async (request: Request) => {
        requests.push(request.clone());

        return backend(request);
    });

    return requests;
}

/**
 * Mounts a table through the public API, the same way as a user of the library does.
 */
export async function mountTable(options: {
    customize?: (config: ConfigSchema) => void,
    backend?: (request: Request) => Promise<Response>,
} = {}) {
    document.body.innerHTML = `<div id="table">Loading..</div>`;

    const requests = stubFetch(options.backend);
    const table = new FetchTable("#table", createConfig(options.customize));

    table.refreshData();
    await settle();

    return {
        table,
        requests,
        lastParams: () => new URL(requests[requests.length - 1].url).searchParams,
    };
}

export function query<T extends HTMLElement = HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);

    if (element === null) {
        throw new Error(`Element "${ selector }" not found`);
    }

    return element;
}

export function texts(selector: string): string[] {
    return [ ...document.querySelectorAll(selector) ].map(element => element.textContent ?? "");
}

export async function click(selector: string, text: string): Promise<void> {
    const element = [ ...document.querySelectorAll<HTMLElement>(selector) ].find(item => item.textContent === text);

    if (element === undefined) {
        throw new Error(`Element "${ selector }" with text "${ text }" not found`);
    }

    element.click();
    await settle();
}

export async function select(selector: string, value: string): Promise<void> {
    const element = query<HTMLSelectElement>(selector);

    element.value = value;
    element.dispatchEvent(new Event("change"));
    await settle();
}
