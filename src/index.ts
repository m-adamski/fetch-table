import { configSchema, ConfigInputSchema, ConfigSchema } from "./schema/config.js";
import { mountElement } from "./utils/mount-element.js";
import EventDispatcher from "./modules/event-dispatcher.js";
import Client from "./modules/client.js";
import TableComponent from "./components/table.js";
import PaginationComponent from "./components/pagination.js";
import SearchComponent from "./components/search.js";
import FilterComponent from "./components/filter.js";

export default class FetchTable {
    private readonly _config: ConfigSchema;
    private readonly _coreElement: HTMLElement | null;
    private readonly _eventDispatcher: EventDispatcher;
    private readonly _client: Client;
    private readonly _components: {
        table: TableComponent | null,
        pagination: PaginationComponent | null,
        search: SearchComponent | null,
        filter: FilterComponent | null,
    } = {
        table: null,
        pagination: null,
        search: null,
        filter: null,
    };

    constructor(elementSelector: string, config: ConfigInputSchema) {
        this._config = this.validateConfig(config);
        this._coreElement = document.querySelector(elementSelector);

        if (!this._coreElement) {
            throw new Error("Container element couldn't be found.");
        }

        // Clear the core element
        this._coreElement.innerHTML = "";

        // Use existing container elements or create new ones
        const containerConfig = this._config.elements?.container;
        const headerContainerElement = mountElement(this._coreElement, "div", containerConfig?.header);
        const containerElement = mountElement(this._coreElement, "div", containerConfig?.container);
        const footerContainerElement = mountElement(this._coreElement, "div", containerConfig?.footer);

        // Define modules
        this._eventDispatcher = new EventDispatcher();
        this._client = new Client(this._config, this._eventDispatcher);

        // Register components
        this._components.table = new TableComponent(containerElement, this._config, this._eventDispatcher, this._client);

        if (this._config.components?.search?.active) {
            this._components.search = new SearchComponent(headerContainerElement, this._config, this._eventDispatcher, this._client);
        }

        if (this._config.components?.filter?.active) {
            this._components.filter = new FilterComponent(headerContainerElement, this._config, this._eventDispatcher, this._client);
        }

        if (this._config.components?.pagination?.active) {
            this._client.pagination = { page: 1, pageSize: this._config.components.pagination.pageSize };
            this._components.pagination = new PaginationComponent(footerContainerElement, this._config, this._eventDispatcher, this._client);
        }
    }

    /**
     * Shortcut for register an event listener for the specified event type.
     *
     * @param event
     * @param callback
     */
    on(event: string, callback: (data?: any) => void): void {
        this._eventDispatcher.register(event, callback, 1000);
    }

    /**
     * Retrieves the current configuration settings.
     */
    get config(): ConfigSchema {
        return this._config;
    }

    /**
     * Retrieves the event dispatcher instance.
     * The event dispatcher is responsible for managing event listeners and dispatching events.
     */
    get eventDispatcher(): EventDispatcher {
        return this._eventDispatcher;
    }

    /**
     * Retrieves the current HTTP client instance.
     */
    get client(): Client {
        return this._client;
    }

    /**
     * Refreshes the data displayed in the table component.
     */
    refreshData(): void {
        this._client.refresh();
    }

    /**
     * Validates the provided configuration object against the defined schema.
     *
     * @param config
     * @private
     */
    private validateConfig(config: ConfigInputSchema): ConfigSchema {
        const configParse = configSchema.safeParse(config);
        if (configParse.success) {
            return configParse.data;
        }

        throw new Error(`Exception while config validation: ${ configParse.error.message }`);
    }
};
