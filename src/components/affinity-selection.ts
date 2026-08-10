import { type Affinity, AFFINITIES } from "../models/affinity";
import { h } from "../vanilla/dom";

export interface AffinitySelectionProps {
    selectedAffinities?: Affinity[];
    onChange?: (affinities: Affinity[]) => void;
}

export function createAffinitySelection({ selectedAffinities = [], onChange }: AffinitySelectionProps): HTMLElement {
    const affinities = [...selectedAffinities];

    const handleToggle = (affinity: Affinity) => {
        const idx = affinities.indexOf(affinity);
        if (idx >= 0) {
            affinities.splice(idx, 1);
        } else {
            if (affinities.length >= 3) return;
            affinities.push(affinity);
        }
        onChange?.([...affinities]);
        render();
    };

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = AFFINITIES.map(affinity =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    class: "checkbox checkbox-sm mr-1",
                    checked: affinities.includes(affinity),
                    disabled: !affinities.includes(affinity) && affinities.length >= 3,
                    onChange: () => handleToggle(affinity),
                }),
                h("span", { class: "text-sm", text: affinity }),
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select between 1 and 3 affinities, or none at all" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
            h("div", { class: "mt-4" },
                h("strong", { text: "Selected:" }),
                document.createTextNode(" " + (affinities.join(", ") || "None")),
            ),
        );
    };

    render();
    return container;
}
