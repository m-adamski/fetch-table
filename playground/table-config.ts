import type { ConfigSchema } from "../src/schema/config";

const BUTTON = "inline-flex items-center rounded-sm px-3 py-2 font-semibold cursor-pointer disabled:cursor-default disabled:opacity-50";
const DEFAULT_BUTTON = `${ BUTTON } text-gray-900 hover:bg-gray-100`;
const ACTIVE_BUTTON = `${ BUTTON } bg-indigo-600 text-white`;
const FIELD = "rounded-md bg-white px-3 py-1.5 outline-1 -outline-offset-1 outline-gray-300";

const HEADER = [
    "px-3 py-3 text-left font-semibold",
    "aria-[sort]:cursor-pointer aria-[sort]:hover:text-indigo-600",
    "aria-[sort=ascending]:after:ml-1 aria-[sort=ascending]:after:content-['↑']",
    "aria-[sort=descending]:after:ml-1 aria-[sort=descending]:after:content-['↓']",
].join(" ");

const column = (label: string): ConfigSchema["columns"][string] => ({
    type: "text",
    label,
    filterable: true,
    searchable: true,
    sortable: true,
});

export function createTableConfig(ajaxMethod: "GET" | "POST", style: "standard" | "simple"): ConfigSchema {
    return {
        ajaxURL: "/api/users",
        ajaxMethod,
        ajaxHeaders: { "Content-Type": "application/json" },
        debug: true,
        columns: {
            id: { ...column("ID"), cellClassName: "px-3 py-3 font-mono text-gray-400" },
            firstName: column("First name"),
            lastName: column("Last name"),
            type: column("Account type"),
            emailAddress: column("Email address"),
            department: column("Department"),
            status: { ...column("Status"), type: "html", sortable: false, filterable: false },
        },
        elements: {
            container: {
                header: { className: "flex flex-wrap items-center justify-between gap-4 py-3" },
                footer: { className: "flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 py-3" },
            },
            table: {
                table: { className: "min-w-full divide-y divide-gray-300" },
                tableHead: { tableCell: { className: HEADER } },
                tableBody: {
                    tableBody: { className: "divide-y divide-gray-200" },
                    tableCell: { className: "px-3 py-3 text-gray-600" },
                },
                placeholder: { className: "py-6 text-center", innerHTML: "No data available" },
            },
            search: {
                input: { className: FIELD, attributes: { placeholder: "Search.." } },
            },
            filter: {
                container: { className: "flex flex-wrap gap-6" },
                item: {
                    container: { className: "flex items-center gap-2" },
                    select: { select: { className: FIELD } },
                    button: {
                        button: { default: { className: DEFAULT_BUTTON }, active: { className: ACTIVE_BUTTON } },
                    },
                },
            },
            pagination: {
                button: {
                    default: { className: DEFAULT_BUTTON },
                    active: { className: ACTIVE_BUTTON },
                    previous: { innerHTML: "&lsaquo;", attributes: { "aria-label": "Previous page" } },
                    next: { innerHTML: "&rsaquo;", attributes: { "aria-label": "Next page" } },
                },
                sizeSelector: {
                    container: { className: "flex items-center gap-2", innerHTML: "<span>Rows per page</span>" },
                    select: { className: FIELD },
                },
            },
        },
        components: {
            search: { active: true },
            filter: {
                active: true,
                allLabel: "All",
                filters: [
                    { columnName: "type", label: "Account type", type: "select", values: ["Member", "Administrator"] },
                    { columnName: "department", label: "Department", type: "button", values: ["Sales", "Marketing"] },
                ],
            },
            pagination: {
                active: true,
                pageSize: 10,
                availableSizes: [10, 20, 50],
                style,
                description: {
                    active: true,
                    innerHTML: "_START_ - _END_ of _TOTAL_ entries (Page _PAGE_CURRENT_ of _PAGE_TOTAL_)",
                },
            },
        },
    };
}
