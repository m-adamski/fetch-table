import type { ConfigSchema } from "../src/schema/config";
import { elements } from "./elements";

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
        elements,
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
