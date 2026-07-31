// Tiny DOM helper for building vanilla components without a framework.

type Child = Node | string | number | null | undefined | false;

export interface ElementAttrs {
    class?: string;
    text?: string;
    html?: string;
    // Any other attribute or event handler (on* keys are attached as listeners).
    [key: string]: unknown;
}

export function h<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    attrs: ElementAttrs = {},
    ...children: Child[]
): HTMLElementTagNameMap[K] {
    const el = document.createElement(tag);

    for (const [key, value] of Object.entries(attrs)) {
        if (value == null || value === false) continue;

        if (key === "class") {
            el.className = String(value);
        } else if (key === "text") {
            el.textContent = String(value);
        } else if (key === "html") {
            el.innerHTML = String(value);
        } else if (key.startsWith("on") && typeof value === "function") {
            el.addEventListener(key.slice(2).toLowerCase(), value as EventListener);
        } else if (typeof value === "boolean") {
            if (value) el.setAttribute(key, "");
        } else {
            el.setAttribute(key, String(value));
        }
    }

    for (const child of children) {
        if (child == null || child === false) continue;
        el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }

    return el;
}

// Replace all children of a container with the provided node.
export function mount(container: HTMLElement, node: Node | null): void {
    container.replaceChildren();
    if (node) container.append(node);
}
