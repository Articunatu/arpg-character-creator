import { Summon } from "../models/summon";
import { SUMMONS } from "../models/summons";
import { h } from "../vanilla/dom";

export interface SummonSelectionProps {
    selectedSummons?: Summon[];
    onChange?: (summons: Summon[]) => void;
}

export function createSummonSelection({ selectedSummons = [], onChange }: SummonSelectionProps): HTMLElement {
    const summons = [...selectedSummons];

    const handleToggle = (summon: Summon) => {
        const idx = summons.indexOf(summon);
        if (idx >= 0) {
            summons.splice(idx, 1);
        } else {
            if (summons.length >= 3) return;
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
                    disabled: !summons.includes(summon) && summons.length >= 3,
                    onChange: () => handleToggle(summon),
                }),
                h("span", { class: "text-sm", text: String(summon) }),
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select between 1 and 3 summons, or none at all" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
        );
    };

    render();
    return container;
}
