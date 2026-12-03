import type { Character } from "../models/character";
import type { Ability } from "../extensions/generate-abilities";
import { generateAbilities } from "../extensions/generate-abilities";
import { h } from "../vanilla/dom";

export type AttackSelectionProps = ({ character: Character; abilities?: never } |
    { abilities: Ability[]; character?: never }) & {
    selectedAttacks?: Ability[];
    onChange?: (attacks: Ability[]) => void;
};

export function createAttackSelection({ character, abilities: generatedAbilities, selectedAttacks = [], onChange }: AttackSelectionProps): HTMLElement {
    const abilities = generatedAbilities ?? generateAbilities(character);
    let selected: Ability[] = [...selectedAttacks];

    const handleToggle = (ability: Ability) => {
        const isSelected = selected.some(a => a.name === ability.name);
        if (!isSelected && selected.length >= 8) return;
        selected = isSelected
            ? selected.filter(a => a.name !== ability.name)
            : [...selected, ability];
        onChange?.(selected);
        render();
    };

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = abilities.map(ability => {
            const isSelected = selected.some(a => a.name === ability.name);
            return h("label", {
                class: `flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition${isSelected ? " ring-2 ring-primary" : ""}`,
            },
                h("input", {
                    type: "checkbox",
                    name: "attackSelection",
                    value: ability.name,
                    class: "checkbox checkbox-sm mr-1",
                    checked: isSelected,
                    disabled: !isSelected && selected.length >= 8,
                    onChange: () => handleToggle(ability),
                }),
                h("span", { class: "text-sm font-semibold", text: ability.name }),
                h("span", { class: "text-xs text-gray-400 ml-2", text: ability.damageType }),
                h("span", { class: "text-xs ml-2", text: `DMG: ${ability.stats.damage}` }),
                h("span", { class: "text-xs ml-2", text: `SPD: ${ability.stats.speed}` }),
                ability.status.length > 0
                    ? h("span", { class: "badge badge-outline badge-xs ml-2", text: ability.status.join(", ") })
                    : null,
            );
        });

        const children: (Node | null)[] = [
            h("h3", { class: "text-lg font-bold mb-2", text: "Select up to 8 attacks" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
            h("div", { class: "mt-4" },
                h("strong", { text: "Selected:" }),
                document.createTextNode(" " + (selected.length > 0 ? selected.map(a => a.name).join(", ") : "None")),
            ),
            abilities.length === 0
                ? h("div", { class: "mt-2 text-sm text-gray-500", text: "No attacks available for this character." })
                : null,
        ];

        container.replaceChildren(...children.filter((c): c is Node => c != null));
    };

    render();
    return container;
}
