import Component from "./component.js";
import { ConfigSchema } from "../schema/config.js";
import { createElement } from "../utils/create-element.js";
import { mountElement } from "../utils/mount-element.js";
import EventDispatcher from "../modules/event-dispatcher.js";
import Client from "../modules/client.js";

export default class SearchComponent extends Component {
    constructor(coreElement: HTMLElement, config: ConfigSchema, eventDispatcher: EventDispatcher, client: Client) {
        super(coreElement, config, eventDispatcher, client);

        this.init();
    }

    private init(): void {
        if (this._config.debug) console.info("[Search Component] Initializing..");

        const containerElement = mountElement(this._coreElement, "div", this._config.elements?.search?.container);

        const inputElement = createElement("input", {
            type: "text",
            className: this._config.elements?.search?.input?.className,
            attributes: this._config.elements?.search?.input?.attributes,
        });

        containerElement.appendChild(inputElement);

        let inputTimeout: any = null;
        inputElement.addEventListener("keyup", () => {
            clearTimeout(inputTimeout);

            inputTimeout = setTimeout(() => {
                if (this._config.debug) console.info(`[Search Component] Searching for "${ inputElement.value }"`);

                // Get search query, dispatch event and refresh data
                let searchQuery: string = inputElement.value;

                this._eventDispatcher.dispatch("search-change", searchQuery);
                this._client.searchQuery = searchQuery;
                this._client.refresh();
            }, 500);
        });
    }
}
