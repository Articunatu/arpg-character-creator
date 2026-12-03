import { Summon } from "../models/summon";
import { SUMMONS } from "../models/summons";
import { h } from "../vanilla/dom";

export interface SummonSelectionProps {
    selectedSummons?: Summon[];
    limit?: number;
    onChange?: (summons: Summon[]) => void;
}

export function createSummonSelection({ selectedSummons = [], limit = 3, onChange }: SummonSelectionProps): HTMLElement {
    const summons = [...selectedSummons];

    const handleToggle = (summon: Summon) => {
        const idx = summons.indexOf(summon);
        if (idx >= 0) {
            summons.splice(idx, 1);
        } else {
            if (summons.length >= limit) return;
            summons.push(summon);
        }
        onChange?.([...summons]);
        render();
    };

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = SUMMONS.map(summon =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    class: "checkbox checkbox-sm mr-1",
                    checked: summons.includes(summon),
                    disabled: !summons.includes(summon) && summons.length >= limit,
                    onChange: () => handleToggle(summon),
                }),
                h("span", { class: "text-sm", text: String(summon) }),
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: limit === 0 ? "Select the Summon affinity to choose a contract" :
                `Select up to ${limit} summon ${limit === 1 ? "contract" : "contracts"}` }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
        );
    };

    render();
    return container;
}
