import { FIGHT_STYLES, type FightStyle } from "../models/fight-style";
import { h } from "../vanilla/dom";

export interface FightStyleSelectionProps {
    selectedFightStyles?: FightStyle[];
    onChange?: (fightStyles: FightStyle[]) => void;
}

export function createFightStyleSelection({ selectedFightStyles = [], onChange }: FightStyleSelectionProps): HTMLElement {
    const fightStyles = [...selectedFightStyles];

    const handleToggle = (fightStyle: FightStyle) => {
        const idx = fightStyles.indexOf(fightStyle);
        if (idx >= 0) {
            fightStyles.splice(idx, 1);
        } else {
            if (fightStyles.length >= 3) return;
            fightStyles.push(fightStyle);
        }
        onChange?.([...fightStyles]);
        render();
    };

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = FIGHT_STYLES.map(fightStyle =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    class: "checkbox checkbox-sm mr-1",
                    checked: fightStyles.includes(fightStyle),
                    disabled: !fightStyles.includes(fightStyle) && fightStyles.length >= 3,
                    onChange: () => handleToggle(fightStyle),
                }),
                h("span", { class: "text-sm", text: fightStyle }),
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select between 1 and 3 fight styles, or none at all" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
            h("div", { class: "mt-4" },
                h("strong", { text: "Selected:" }),
                document.createTextNode(" " + (fightStyles.join(", ") || "None")),
            ),
        );
    };

    render();
    return container;
}
