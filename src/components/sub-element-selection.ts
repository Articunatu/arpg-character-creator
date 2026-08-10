import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import type { Element } from "../models/elements";
import { h } from "../vanilla/dom";

export interface SubElementSelectionProps {
    characterElements: Element[];
    selectedSubElements?: string[];
    onChange?: (elements: string[]) => void;
}

export function createSubElementSelection({ characterElements, selectedSubElements = [], onChange }: SubElementSelectionProps): HTMLElement {
    const subElements = [...selectedSubElements];

    const subElementOptions = SUB_ELEMENTS.filter(se => characterElements.includes(se.element));

    const handleToggle = (id: string) => {
        const idx = subElements.indexOf(id);
        if (idx >= 0) {
            subElements.splice(idx, 1);
        } else {
            if (subElements.length >= 3) return;
            subElements.push(id);
        }
        onChange?.([...subElements]);
        render();
    };

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = subElementOptions.map(se =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    class: "checkbox checkbox-sm mr-1",
                    checked: subElements.includes(se.id),
                    disabled: !subElements.includes(se.id) && subElements.length >= 3,
                    onChange: () => handleToggle(se.id),
                }),
                h("span", { class: "text-sm", text: se.name }),
                h("span", { class: "text-xs text-gray-400", text: `(${se.element})` }),
            )
        );

        const selectedLabel = subElements.length > 0
            ? subElementOptions.filter(se => subElements.includes(se.id)).map(se => se.name).join(", ")
            : "None";

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select between 1 and 3 sub-elements, or none at all" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
            h("div", { class: "mt-4" },
                h("strong", { text: "Selected:" }),
                document.createTextNode(" " + selectedLabel),
            ),
        );
    };

    render();
    return container;
}
