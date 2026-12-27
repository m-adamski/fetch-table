import type { ConfigSchema } from "../../src/schema/config";

export const API_URL = "http://localhost/api/users";

const column = (label: string): ConfigSchema["columns"][string] => ({
    type: "text",
    label,
    filterable: true,
    searchable: true,
    sortable: true,
});

/**
 * Creates a complete, valid configuration. Use the callback to adjust it to the needs of a test.
 */
export function createConfig(customize: (config: ConfigSchema) => void = () => {}): ConfigSchema {
    const config: ConfigSchema = {
        ajaxURL: API_URL,
        ajaxMethod: "GET",
        ajaxHeaders: { "Content-Type": "application/json" },
        debug: false,
        columns: {
            id: column("ID"),
            firstName: column("First name"),
            type: column("Account type"),
            department: column("Department"),
            status: { ...column("Status"), type: "html", sortable: false, filterable: false },
        },
        elements: {
            table: {
                placeholder: { innerHTML: "No data available" },
            },
            pagination: {
                button: {
                    previous: { innerHTML: "Previous" },
                    next: { innerHTML: "Next" },
                },
            },
        },
        components: {
            search: { active: true },
            filter: {
                active: true,
                allLabel: "All",
                filters: [
                    { columnName: "type", label: "Account type", type: "select", values: [ "Member", "Administrator" ] },
                    { columnName: "department", label: "Department", type: "button", values: [ "Sales", "Marketing" ] },
                ],
            },
            pagination: {
                active: true,
                pageSize: 10,
                availableSizes: [ 10, 20, 50 ],
                style: "standard",
                description: { active: true, innerHTML: "_START_-_END_ of _TOTAL_, page _PAGE_CURRENT_ of _PAGE_TOTAL_" },
            },
        },
    };

    customize(config);

    return config;
}
