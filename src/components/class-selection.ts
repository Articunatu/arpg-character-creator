import type { ClassInput } from "../models/class-input";
import { h } from "../vanilla/dom";

export interface ClassSelectionProps {
    value: ClassInput;
    onChange: (value: ClassInput) => void;
}

const STAT_NAMES: Array<{ key: keyof Omit<ClassInput, "name">; label: string }> = [
    { key: "health", label: "Health" },
    { key: "strength", label: "Strength" },
    { key: "toughness", label: "Toughness" },
    { key: "magic", label: "Magic" },
    { key: "composition", label: "Composition" },
    { key: "agility", label: "Agility" },
];

export function getClassValidationError(value: ClassInput): string {
    const stats = STAT_NAMES.map(({ key }) => value[key]);
    if (stats.some(stat => !Number.isInteger(stat) || stat < 1 || stat > 5)) {
        return "Each stat must be a whole number between 1 and 5.";
    }
    if (stats.reduce((total, stat) => total + stat, 0) > 18) return "Total exceeds 18.";
    if (stats.includes(5) && !stats.includes(1)) return "A stat of 5 requires at least one stat of 1.";
    return "";
}

export function createClassSelection({ value, onChange }: ClassSelectionProps): HTMLElement {
    const state: ClassInput = { ...value };

    const totalSpan = h("span");
    const warning = h("div", { class: "text-red-500", text: "Total exceeds 18!" });
    const summary = h("div", { class: "mt-4" }, totalSpan);

    const updateSummary = () => {
        const statSum = state.health + state.strength + state.toughness + state.magic + state.composition + state.agility;
        totalSpan.className = statSum > 18 ? "text-red-500 font-bold" : "text-green-600 font-semibold";
        totalSpan.textContent = `Total: ${statSum} / 18`;
        warning.textContent = getClassValidationError(state);
        if (warning.textContent) {
            if (!warning.isConnected) summary.append(warning);
        } else if (warning.isConnected) {
            warning.remove();
        }
    };

    const handleStatChange = (key: keyof Omit<ClassInput, "name">, statValue: number) => {
        state[key] = statValue;
        onChange({ ...state });
        updateSummary();
    };

    const rows = STAT_NAMES.map(({ key, label }) => {
        const input = h("input", {
            type: "number",
            min: 1,
            max: 5,
            value: state[key],
            class: "input input-bordered w-20",
            onFocus: (e: Event) => (e.target as HTMLInputElement).select(),
            onInput: (e: Event) => {
                const raw = Number((e.target as HTMLInputElement).value);
                const clamped = Math.max(1, Math.min(5, raw));
                (e.target as HTMLInputElement).value = String(clamped);
                handleStatChange(key, clamped);
            },
        });
        return h("div", { class: "flex items-center gap-4" },
            h("label", { class: "w-32 font-medium", text: label }),
            input,
        );
    });

    updateSummary();

    return h("div", { class: "p-4" },
        h("h3", { class: "text-lg font-bold mb-2", text: "Distribute your stats (1-5 each, total ≤ 18)" }),
        h("div", { class: "flex flex-col gap-3" }, ...rows),
        summary,
    );
}
