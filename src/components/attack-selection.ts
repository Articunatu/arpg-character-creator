import type { Ability } from "../extensions/generate-abilities";
import { h } from "../vanilla/dom";

export const ATTACK_INPUTS = ["RT", "LT", "RB", "LB", "RT+LT", "RT+LB", "LT+RB", "RB+LB"] as const;

export type AttackInput = typeof ATTACK_INPUTS[number];
export type AttackBindings = Partial<Record<AttackInput, Ability>>;

interface AttackSelectionProps {
    abilities: Ability[];
    bindings: AttackBindings;
    onChange: (bindings: AttackBindings) => void;
}

export function createAttackSelection({ abilities, bindings, onChange }: AttackSelectionProps): HTMLElement {
    const selected = { ...bindings };
    const byName = new Map(abilities.map(ability => [ability.name, ability]));

    const slots = ATTACK_INPUTS.map((input, index) => {
        const select = h("select", {
            class: "select select-bordered w-full",
            disabled: abilities.length === 0,
            onChange: () => {
                const attack = byName.get(select.value);
                if (attack) selected[input] = attack;
                else delete selected[input];
                updateOptions();
                onChange({ ...selected });
            },
        },
        h("option", { value: "", text: "Unassigned" }),
        ...abilities.map(ability => h("option", {
            value: ability.name,
            text: `${ability.name} · ${ability.damageType} · DMG ${ability.stats.damage} · SPD ${ability.stats.speed}`,
        })));

        select.value = selected[input]?.name ?? "";

        return {
            input,
            select,
            label: h("label", { class: "flex flex-col gap-1" },
                h("span", { class: "font-medium", text: `Attack ${index + 1} (${input})` }),
                select,
            ),
        };
    });

    function updateOptions() {
        const assigned = new Set(Object.values(selected).map(attack => attack.name));
        for (const { input, select } of slots) {
            for (const option of Array.from(select.options)) {
                option.disabled = assigned.has(option.value) && option.value !== selected[input]?.name;
            }
        }
    }

    updateOptions();

    return h("div", { class: "p-4" },
        h("h3", { class: "text-lg font-bold mb-2", text: "Controller attack slots" }),
        h("div", { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, ...slots.map(slot => slot.label)),
        abilities.length === 0
            ? h("p", { class: "mt-2 text-sm text-gray-500", text: "No attacks available for this character." })
            : null,
    );
}
