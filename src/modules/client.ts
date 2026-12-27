import { ConfigSchema } from "../schema/config.js";
import { ResponseSchema, responseSchema } from "../schema/response.js";
import { Sort } from "../interfaces/sort.js";
import { Pagination } from "../interfaces/pagination.js";
import { Filter } from "../interfaces/filter.js";
import EventDispatcher from "./event-dispatcher.js";

export default class Client {
    private readonly _config: ConfigSchema;
    private readonly _eventDispatcher: EventDispatcher;

    private _sort: Sort | null = null;
    private _pagination: Pagination | null = null;
    private _searchQuery: string | null = null;
    private _filter: Filter[] = [];
    private _abortController: AbortController | null = null;

    constructor(config: ConfigSchema, eventDispatcher: EventDispatcher) {
        this._config = config;
        this._eventDispatcher = eventDispatcher;
    }

    /**
     * Refreshes data by triggering an AJAX request to the configured URL.
     * Handles the data response and dispatches appropriate events in the process,
     * including "before-data-fetch", "data-fetch", "after-data-fetch", and "data-fetch-error".
     *
     * A pending request is aborted and none of its further events are dispatched, so an outdated response
     * never replaces a newer one.
     */
    public refresh(): void {
        if (this._config.debug) console.info("Refreshing data..");

        this._abortController?.abort();
        this._abortController = new AbortController();

        // Generate request
        const signal: AbortSignal = this._abortController.signal;
        const fetchRequest: Request = this.generateRequest(signal);

        // Dispatch event with fetch request to allow for custom handling
        this._eventDispatcher.dispatch("before-data-fetch", fetchRequest);

        this.fetchData(fetchRequest).then(data => {
            if (!signal.aborted) this._eventDispatcher.dispatch("data-fetch", data);
        }).catch(error => {
            if (signal.aborted) return;

            if (this._config.debug) console.error(error);
            this._eventDispatcher.dispatch("data-fetch-error", { error: error });
        }).finally(() => {
            if (!signal.aborted) this._eventDispatcher.dispatch("after-data-fetch");
        });
    }

    get sort(): Sort | null {
        return this._sort;
    }

    set sort(value: Sort | null) {
        this._sort = value;
    }

    get pagination(): Pagination | null {
        return this._pagination;
    }

    set pagination(value: Pagination | null) {
        this._pagination = value;
    }

    get searchQuery(): string | null {
        return this._searchQuery;
    }

    /**
     * Sets the search query. A changed query returns to the first page, as the number of results may be different.
     */
    set searchQuery(value: string | null) {
        if (this._pagination !== null && (value ?? "") !== (this._searchQuery ?? "")) {
            this._pagination = { ...this._pagination, page: 1 };
        }

        this._searchQuery = value;
    }

    get filters(): Filter[] {
        return this._filter;
    }

    addFilter(filter: Filter, replace: boolean = false) {

        // Check if defined column exists in the configuration
        if (!Object.entries(this._config.columns).find(([name, column]) => name === filter.columnName)) {
            throw new Error(`Column '${ filter.columnName }' does not exist in the table configuration.`);
        }

        // Replace existing filter if the replacement flag is set
        if (this._filter.find(f => f.columnName === filter.columnName)) {
            if (replace) {
                const index = this._filter.findIndex(f => f.columnName === filter.columnName);
                this._filter.splice(index, 1, filter);
            } else {
                throw new Error(`Filter for column '${ filter.columnName }' already exists.`);
            }
        } else {
            this._filter.push(filter);
        }
    }

    removeFilter(columnName: string): void {
        const index = this._filter.findIndex(f => f.columnName === columnName);
        if (index !== -1) {
            this._filter.splice(index, 1);
        }
    }

    /**
     * Sends the request and returns the validated response data.
     *
     * @param request
     * @private
     */
    private async fetchData(request: Request): Promise<ResponseSchema> {
        const response = await fetch(request);

        if (!response.ok) {
            throw new Error(`Request failed with status ${ response.status }`);
        }

        return responseSchema.parse(await response.json());
    }

    /**
     * Generates and returns a new Request object based on the current configuration.
     *
     * The request is constructed using parameters defined in the `_config` object.
     * Depending on the HTTP method specified in `_config.ajaxMethod`, the request URL and body
     * will be formatted accordingly.
     *
     * For `GET` requests, the URL is appended with query parameters generated by `generateURLSearchParams()`.
     * For `POST` requests, the request body is generated by `generateRequestBody()` and stringifies as JSON.
     *
     * @param signal
     * @private
     * @returns {Request}
     */
    private generateRequest(signal: AbortSignal): Request {
        const separator = this._config.ajaxURL.includes("?") ? "&" : "?";
        const ajaxURL = this._config.ajaxMethod === "GET" ? this._config.ajaxURL + separator + this.generateURLSearchParams() : this._config.ajaxURL;
        const ajaxBody = this._config.ajaxMethod === "POST" ? JSON.stringify(this.generateRequestBody()) : null;

        return new Request(ajaxURL, {
            method: this._config.ajaxMethod,
            headers: this._config.ajaxHeaders,
            body: ajaxBody,
            signal: signal,
        });
    }

    /**
     * Generates and returns the request body containing pagination and sort data.
     *
     * @private
     */
    private generateRequestBody(): {
        search?: string,
        pagination?: { page: number, size: number },
        sort?: { column: string, direction: string },
        filter?: Filter[]
    } {
        let requestBody: {
            search?: string,
            pagination?: { page: number, size: number },
            sort?: { column: string, direction: string },
            filter?: Filter[]
        } = {};

        if (this._searchQuery !== null && this._searchQuery !== "") {
            requestBody = { ...requestBody, search: this._searchQuery };
        }

        if (this._pagination !== null) {
            requestBody = {
                ...requestBody,
                pagination: {
                    page: this._pagination.page,
                    size: this._pagination.pageSize
                }
            };
        }

        if (this._sort !== null) {
            requestBody = {
                ...requestBody,
                sort: { column: this._sort.columnName, direction: this._sort.direction }
            };
        }

        if (this._filter.length > 0) {
            requestBody = {
                ...requestBody,
                filter: this._filter
            };
        }

        return requestBody;
    }

    /**
     * Generates and returns URL search parameters based on the current pagination and sort settings.
     *
     * If pagination details are available, they are added as "pagination-page" and "pagination-size" parameters.
     * If sorting details are specified, they are added as "sort-column" and "sort-direction" parameters.
     *
     * @return {URLSearchParams}
     */
    private generateURLSearchParams(): URLSearchParams {
        let params = new URLSearchParams();

        if (this._searchQuery !== null) {
            params.append("search", this._searchQuery);
        }

        if (this._pagination !== null) {
            params.append("pagination[page]", this._pagination.page.toString());
            params.append("pagination[size]", this._pagination.pageSize.toString());
        }

        if (this._sort !== null) {
            params.append("sort[column]", this._sort.columnName);
            params.append("sort[direction]", this._sort.direction);
        }

        if (this._filter.length > 0) {
            for (let i = 0; i < this._filter.length; i++) {
                params.append(`filter[${ i }]`, `${ this._filter[i].columnName }=${ this._filter[i].value }`);
            }
        }

        return params;
    }
};
