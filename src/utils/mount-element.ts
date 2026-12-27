import { createElement } from "./create-element.js";
import { selectElement } from "./select-element.js";

interface MountOptions {
    className?: string;
    querySelector?: string;
    attributes?: Record<string, string>;
}

/**
 * Returns the existing element matching the configured query selector.
 * If there is no such element, creates a new one and appends it to the parent.
 *
 * @param parent
 * @param tagName
 * @param options
 * @param properties Additional properties of the created element
 */
export function mountElement(
    parent: HTMLElement,
    tagName: keyof HTMLElementTagNameMap,
    options: MountOptions = {},
    properties: Record<string, unknown> = {}
): HTMLElement {
    const existingElement = selectElement(options.querySelector);

    if (existingElement !== null) {
        return existingElement;
    }

    const element = createElement(tagName, {
        className: options.className,
        attributes: options.attributes,
        ...properties,
    });

    parent.appendChild(element);

    return element;
}
