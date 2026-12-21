import { type Affinity, AFFINITIES, deriveAffinityLevels } from "../models/affinity";
import { h } from "../vanilla/dom";

export interface AffinitySelectionProps {
    selectedAffinities?: Affinity[];
    summonAffinityId?: string;
    onChange?: (affinities: Affinity[]) => void;
}

export function createAffinitySelection({ selectedAffinities = [], summonAffinityId, onChange }: AffinitySelectionProps): HTMLElement {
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
        const levels = deriveAffinityLevels(affinities);
        const options = AFFINITIES.map(affinity =>
            h("div", { class: "flex items-center gap-2" },
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    id: affinity === "Summon" ? summonAffinityId : undefined,
                    class: "checkbox checkbox-sm mr-1",
                    checked: affinities.includes(affinity),
                    disabled: !affinities.includes(affinity) && affinities.length >= 3,
                    onChange: () => handleToggle(affinity),
                }),
                h("span", { class: "text-sm", text: affinity }),
            ),
            levels[affinity] !== undefined
                ? h("span", { class: "text-sm", text: `Level ${levels[affinity]}` })
                : null,
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select up to three affinities" }),
            h("p", { class: "mb-2", text: "Levels are assigned automatically. One affinity gives level 4, two give level 3, and three give level 2. Summon caps at level 3." }),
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
