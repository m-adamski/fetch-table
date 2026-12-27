import Component from "./component.js";
import { ConfigSchema } from "../schema/config.js";
import EventDispatcher from "../modules/event-dispatcher.js";
import Client from "../modules/client.js";
export default class FilterComponent extends Component {
    constructor(coreElement: HTMLElement, config: ConfigSchema, eventDispatcher: EventDispatcher, client: Client);
    private init;
}
