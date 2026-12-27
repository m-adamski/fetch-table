import FetchTable from "../src/index";
import { createTableConfig } from "./table-config";

const EVENTS = [
    "before-data-fetch", "data-fetch", "data-fetch-error", "after-data-fetch",
    "sort-change", "search-change", "filter-value-change", "pagination-change", "pagination-size-change",
];

const controls = document.querySelector<HTMLFormElement>("#controls")!;
const log = document.querySelector<HTMLOListElement>("#log")!;
const control = (name: string) => controls.elements.namedItem(name) as HTMLSelectElement;

// The method and the pagination style are part of the table configuration, so changing them reloads the page
const params = new URLSearchParams(location.search);

for (const name of ["method", "style"]) {
    control(name).value = params.get(name) ?? control(name).options[0].value;
    control(name).addEventListener("change", () => {
        params.set(name, control(name).value);
        location.search = params.toString();
    });
}

const fetchTable = new FetchTable("#table", createTableConfig(
    control("method").value as "GET" | "POST",
    control("style").value as "standard" | "simple"
));

// The response status and the delay are applied to the next request
fetchTable.on("before-data-fetch", (request: Request) => {
    request.headers.set("X-Mock-Status", control("status").value);
    request.headers.set("X-Mock-Delay", control("delay").value);
});

EVENTS.forEach(event => fetchTable.on(event, async (data) => {
    const item = document.createElement("li");
    item.dataset.event = event;
    item.textContent = event;
    log.prepend(item);

    if (data instanceof Request) {
        const url = decodeURIComponent(data.url.replace(location.origin, ""));
        const body = data.method === "POST" ? await data.clone().text() : "";

        item.textContent += ` ${ data.method } ${ url } ${ body }`;
    } else if (event === "data-fetch") {
        item.textContent += ` ${ data.data.length } rows, ${ data.totalRecords } total`;
    } else if (data?.error) {
        item.textContent += ` ${ data.error }`;
    } else if (data !== undefined) {
        item.textContent += ` ${ JSON.stringify(data) }`;
    }
}));

document.querySelector("#refresh")!.addEventListener("click", () => fetchTable.refreshData());

// Available in the browser console
Object.assign(window, { fetchTable });

fetchTable.refreshData();
