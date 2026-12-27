import Component from "./component.js";
import { ConfigSchema } from "../schema/config.js";
import { ResponseSchema } from "../schema/response.js";
import { Sort } from "../interfaces/sort.js";
import { createElement } from "../utils/create-element.js";
import EventDispatcher from "../modules/event-dispatcher.js";
import Client from "../modules/client.js";

export default class TableComponent extends Component {
    private readonly _sortableHeaders: Map<string, HTMLElement> = new Map();
    private _elements: { table: HTMLElement | null, head: HTMLElement | null, body: HTMLElement | null } = {
        table: null,
        head: null,
        body: null
    }

    constructor(coreElement: HTMLElement, config: ConfigSchema, eventDispatcher: EventDispatcher, client: Client) {
        super(coreElement, config, eventDispatcher, client);

        // Register event handlers
        this._eventDispatcher.register("data-fetch", (data) => this.render(data));
        this._eventDispatcher.register("before-data-fetch", () => this.updateSortIndicators());

        this.init();
    }

    /**
     * Initializes the table component by creating and appending the table's core elements,
     * including the table, header, and body, as well as setting up column headers and sorting behavior.
     */
    private init(): void {
        if (this._config.debug) console.info("[Table Component] Initializing..");

        this._coreElement.innerHTML = "";

        // Create core elements
        this._elements.table = createElement("table", {
            className: this._config.elements?.table?.table?.className,
            attributes: this._config.elements?.table?.table?.attributes
        });

        this._elements.head = createElement("thead", {
            className: this._config.elements?.table?.tableHead?.tableHead?.className,
            attributes: this._config.elements?.table?.tableHead?.tableHead?.attributes
        });

        this._elements.body = createElement("tbody", {
            className: this._config.elements?.table?.tableBody?.tableBody?.className,
            attributes: this._config.elements?.table?.tableBody?.tableBody?.attributes
        });

        // Create header cells
        const columnRowElement = createElement("tr", {
            className: this._config.elements?.table?.tableHead?.tableRow?.className,
            attributes: this._config.elements?.table?.tableHead?.tableRow?.attributes,
        });

        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries
        for (const [name, column] of Object.entries(this._config.columns)) {
            const columnElement = createElement("th", {
                scope: "col",
                className: column.className || this._config.elements?.table?.tableHead?.tableCell?.className,
                attributes: this._config.elements?.table?.tableHead?.tableCell?.attributes,
                innerHTML: column.label
            });

            if (column.sortable) {
                this._sortableHeaders.set(name, columnElement);

                // Allow sorting with the keyboard
                columnElement.tabIndex = 0;
                columnElement.addEventListener("keydown", (event) => {
                    if (event.target === columnElement && !event.repeat && (event.key === "Enter" || event.key === " ")) {
                        // Prevent the page from scrolling with the space key
                        event.preventDefault();
                        this.sortBy(name);
                    }
                });

                columnElement.addEventListener("click", () => this.sortBy(name));
            }

            columnRowElement.appendChild(columnElement);
        }

        this._elements.head.appendChild(columnRowElement);
        this._elements.table.appendChild(this._elements.head);
        this._elements.table.appendChild(this._elements.body);

        this._coreElement.appendChild(this._elements.table);

        this.updateSortIndicators();
    }

    /**
     * Sorts data by the specified column. Sorting by the same column again reverses the direction.
     *
     * @param columnName
     * @private
     */
    private sortBy(columnName: string): void {
        if (this._isLoading) return;

        if (this._config.debug) console.info(`[Table Component] Sort by the column: ${ columnName }`);

        // Create the sort object, dispatch event and refresh data
        const currentSort = this._client.sort;
        const sort: Sort = {
            columnName: columnName,
            direction: currentSort?.columnName === columnName && currentSort.direction === "ASC" ? "DESC" : "ASC"
        };

        this._eventDispatcher.dispatch("sort-change", sort);
        this._client.sort = sort;
        this._client.refresh();
    }

    /**
     * Marks the sorted column with the "aria-sort" attribute, which can be also used for styling.
     *
     * @private
     */
    private updateSortIndicators(): void {
        const sort = this._client.sort;

        this._sortableHeaders.forEach((element, columnName) => {
            const direction = sort?.direction === "DESC" ? "descending" : "ascending";

            element.setAttribute("aria-sort", sort?.columnName === columnName ? direction : "none");
        });
    }

    /**
     * Renders the table data to the body element of the table component.
     * Validates the required elements' presence and updates the DOM based on the provided data.
     * Throws an error if the body element is not initialized or if column data is missing.
     *
     * @param data
     * @private
     */
    private render(data: ResponseSchema): void {
        if (this._config.debug) console.info("[Table Component] Rendering data..");

        if (this._elements.body === null) {
            throw new Error("[Table Component] Body element couldn't be found. First, initialize the component with the init() method")
        }

        this._elements.body.innerHTML = "";

        // Check if data is empty and show the placeholder if needed
        if (data.data.length === 0) {
            const placeholderElement = createElement("tr", {
                className: this._config.elements?.table?.tableBody?.tableRow?.className,
                attributes: this._config.elements?.table?.tableBody?.tableRow?.attributes,
            });

            const placeholderCellElement = createElement("td", {
                colSpan: Object.keys(this._config.columns).length,
                className: this._config.elements?.table?.placeholder?.className || this._config.elements?.table?.tableBody?.tableCell?.className,
                attributes: this._config.elements?.table?.placeholder?.attributes,
                innerHTML: this._config.elements?.table?.placeholder?.innerHTML,
            })

            placeholderElement.appendChild(placeholderCellElement);
            this._elements.body?.appendChild(placeholderElement);
        } else {
            data.data.forEach(dataItem => {
                const rowElement = createElement("tr", {
                    className: this._config.elements?.table?.tableBody?.tableRow?.className,
                    attributes: this._config.elements?.table?.tableBody?.tableRow?.attributes,
                });

                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries
                for (const [name, column] of Object.entries(this._config.columns)) {
                    const item = dataItem.find(function (item) {
                        return item.column === name;
                    });

                    if (item === undefined) {
                        throw new Error(`[Table Component] Column ${ name } not found`);
                    }

                    const columnElement = createElement("td", {
                        className: item.className || column.cellClassName || this._config.elements?.table?.tableBody?.tableCell?.className,
                        attributes: this._config.elements?.table?.tableBody?.tableCell?.attributes
                    });

                    // Null is displayed as an empty cell
                    const value = String(item.value ?? "");

                    // Set cell content based on the column type
                    if (column.type === "text") {
                        columnElement.innerText = value;
                    } else if (column.type === "html") {
                        columnElement.innerHTML = value;
                    }

                    rowElement.appendChild(columnElement);
                }

                this._elements.body?.appendChild(rowElement);
            });
        }
    }
}
