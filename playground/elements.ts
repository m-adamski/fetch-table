const button = "inline-flex items-center rounded-sm px-3 py-2 font-semibold cursor-pointer disabled:cursor-default disabled:opacity-50";
const defaultButton = `${ button } text-gray-900 hover:bg-gray-100`;
const activeButton = `${ button } bg-indigo-600 text-white`;
const field = "rounded-md bg-white px-3 py-1.5 outline-1 -outline-offset-1 outline-gray-300";

const headerCell = [
    "px-3 py-3 text-left font-semibold",

    // Only sortable columns have the "aria-sort" attribute
    "aria-[sort]:cursor-pointer aria-[sort]:hover:text-indigo-600 aria-[sort]:after:ml-1",
    "aria-[sort=none]:after:content-['↕'] aria-[sort=none]:after:opacity-30",
    "aria-[sort=ascending]:after:content-['↑']",
    "aria-[sort=descending]:after:content-['↓']",

    // Header focused with the keyboard
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600",
].join(" ");

export const elements = {
    container: {
        header: { className: "flex flex-wrap items-center justify-between gap-4 py-3" },
        footer: { className: "flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 py-3" },
    },
    table: {
        table: { className: "min-w-full divide-y divide-gray-300 text-sm" },
        tableHead: { tableCell: { className: headerCell } },
        tableBody: {
            tableBody: { className: "divide-y divide-gray-200" },
            tableRow: { className: "hover:bg-gray-50" },
            tableCell: { className: "px-3 py-3 text-gray-600" },
        },
        placeholder: { className: "py-6 text-center text-gray-500", innerHTML: "No data available" },
    },
    search: {
        input: { className: field, attributes: { placeholder: "Search.." } },
    },
    filter: {
        container: { className: "flex flex-wrap gap-6" },
        item: {
            container: { className: "flex items-center gap-2" },
            label: { className: "text-gray-700" },
            select: { select: { className: field } },
            button: {
                button: { default: { className: defaultButton }, active: { className: activeButton } },
            },
        },
    },
    pagination: {
        button: {
            default: { className: defaultButton },
            active: { className: activeButton, attributes: { "aria-current": "page" } },
            previous: { innerHTML: "&lsaquo;", attributes: { "aria-label": "Previous page" } },
            next: { innerHTML: "&rsaquo;", attributes: { "aria-label": "Next page" } },
        },
        sizeSelector: {
            container: { className: "flex items-center gap-2", innerHTML: "<span>Rows per page</span>" },
            select: { className: field },
        },
    },
};
