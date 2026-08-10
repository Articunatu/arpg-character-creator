import { type Element, ELEMENTS } from "../models/elements";
import { h } from "../vanilla/dom";

export interface ElementSelectionProps {
    selectedElements?: Element[];
    onChange?: (elements: Element[]) => void;
}

export function createElementSelection({ selectedElements = [], onChange }: ElementSelectionProps): HTMLElement {
    const elements = [...selectedElements];

    const handleToggle = (element: Element) => {
        const idx = elements.indexOf(element);
        if (idx >= 0) {
            elements.splice(idx, 1);
        } else {
            if (elements.length >= 3) return;
            elements.push(element);
        }
        onChange?.([...elements]);
        render();
    };

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = ELEMENTS.map(element =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    class: "checkbox checkbox-sm mr-1",
                    checked: elements.includes(element),
                    disabled: !elements.includes(element) && elements.length >= 3,
                    onChange: () => handleToggle(element),
                }),
                h("span", { class: "text-sm", text: element }),
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select between 1 and 3 elements, or none at all" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
            h("div", { class: "mt-4" },
                h("strong", { text: "Selected:" }),
                document.createTextNode(" " + (elements.join(", ") || "None")),
            ),
        );
    };

    render();
    return container;
}
