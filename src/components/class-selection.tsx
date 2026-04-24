import React from "react";
import type { ClassInput } from "../models/class-input";

interface ClassSelectionProps {
    value: ClassInput;
    onChange: (value: ClassInput) => void;
}

const STAT_NAMES: Array<{
    key: keyof Omit<ClassInput, "name">;
    label: string;
}> = [
    { key: "health", label: "Health" },
    { key: "strength", label: "Strength" },
    { key: "toughness", label: "Toughness" },
    { key: "magic", label: "Magic" },
    { key: "composition", label: "Composition" },
    { key: "agility", label: "Agility" },
];

export const ClassSelection: React.FC<ClassSelectionProps> = ({ value, onChange }) => {
    const statSum =
        value.health +
        value.strength +
        value.toughness +
        value.magic +
        value.composition +
        value.agility;

    const handleStatChange = (key: keyof Omit<ClassInput, "name">, statValue: number) => {
        onChange({ ...value, [key]: statValue });
    };

    return (
        <div className="p-4">
        <h3 className="text-lg font-bold mb-2">Distribute your stats (1-5 each, total ≤ 18)</h3>
            <div className="flex flex-col gap-3">
                {STAT_NAMES.map(({ key, label }) => (
                <div key={key} className="flex items-center gap-4">
                    <label className="w-32 font-medium">{label}</label>
                        <input
                            type="number"
                            min={1}
                            max={5}
                            value={value[key]}
                            onChange={e => handleStatChange(key, Math.max(1, Math.min(5, Number(e.target.value))))}
                            onFocus={e => e.target.select()}
                            className="input input-bordered w-20"
                        />
                </div>
                ))}
            </div>
            <div className="mt-4">
                <span className={statSum > 18 ? "text-red-500 font-bold" : "text-green-600 font-semibold"}>
                Total: {statSum} / 18
                </span>
                {statSum > 18 && <div className="text-red-500">Total exceeds 18!</div>}
            </div>
        </div>
    );
};
