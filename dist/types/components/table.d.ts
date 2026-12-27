import Component from "./component.js";
import { ConfigSchema } from "../schema/config.js";
import EventDispatcher from "../modules/event-dispatcher.js";
import Client from "../modules/client.js";
export default class TableComponent extends Component {
    private readonly _sortableHeaders;
    private _elements;
    constructor(coreElement: HTMLElement, config: ConfigSchema, eventDispatcher: EventDispatcher, client: Client);
    /**
     * Initializes the table component by creating and appending the table's core elements,
     * including the table, header, and body, as well as setting up column headers and sorting behavior.
     */
    private init;
    /**
     * Sorts data by the specified column. Sorting by the same column again reverses the direction.
     *
     * @param columnName
     * @private
     */
    private sortBy;
    /**
     * Marks the sorted column with the "aria-sort" attribute, which can be also used for styling.
     *
     * @private
     */
    private updateSortIndicators;
    /**
     * Renders the table data to the body element of the table component.
     * Validates the required elements' presence and updates the DOM based on the provided data.
     * Throws an error if the body element is not initialized or if column data is missing.
     *
     * @param data
     * @private
     */
    private render;
}
