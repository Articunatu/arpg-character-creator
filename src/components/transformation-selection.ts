import type { Transformation } from "../models/transformation";
import type { Character } from "../models/character";
import { Summon } from "../models/summon";
import { FIGHT_STYLES, type FightStyle } from "../models/fight-style";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import { h } from "../vanilla/dom";

export interface TransformationSelectionProps {
    character: Character;
    value: Transformation | null;
    onChange: (transformation: Transformation) => void;
}

export function createTransformationSelection({ character, value, onChange }: TransformationSelectionProps): HTMLElement {
    const availableTransformations = (): Transformation[] => {
        let transformations: Transformation[] = [
            "Aura", "Cloak", "Item", "Weapon", "Animal", "Golem", "Area", "Suit", "Armor", "Giant",
        ];

        const summonValues = Object.values(Summon).slice(0, -2);
        if (!summonValues.includes(character.specialization as Summon)) {
            transformations = transformations.filter(t => t !== "Animal");
        }

        if (character.elements.length !== 1 || !SUB_ELEMENTS.map(s => s.name).includes(character.specialization)) {
            transformations = transformations.filter(t => t !== "Golem" && t !== "Area");
        }

        if (!FIGHT_STYLES.includes(character.specialization as FightStyle)) {
            transformations = transformations.filter(t => t !== "Weapon");
        }

        return transformations;
    };

    let selected = value;
    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = availableTransformations().map(transformation =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "radio",
                    class: "radio radio-primary mr-1",
                    name: "transformation",
                    value: transformation,
                    checked: selected === transformation,
                    onChange: () => {
                        selected = transformation;
                        onChange(transformation);
                        render();
                    },
                }),
                h("span", { class: "text-sm", text: transformation }),
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select a Transformation" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
        );
    };

    render();
    return container;
}
