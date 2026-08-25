import React, { useState } from "react";
import type { Summon } from "../models/summon";
import { SUMMONS } from "../models/summons";

interface SummonSelectionProps {
    selectedSummons?: Summon[];
    onChange?: (summons: Summon[]) => void;
}

export const SummonSelection: React.FC<SummonSelectionProps> = ({ selectedSummons = [], onChange }) => {
    const [summons, setSummons] = useState<Summon[]>(selectedSummons);

    const handleToggle = (summon: Summon) => {
        let updated: Summon[];
        if (summons.includes(summon)) {
        updated = summons.filter(e => e !== summon);
        } else {
        if (summons.length >= 3) return;
        updated = [...summons, summon];
        }
        setSummons(updated);
        if (onChange) onChange(updated);
    };

    return (
        <div className="p-4">
        <h3 className="text-lg font-bold mb-2">Select between 1 and 3 summons, or none at all</h3>
        <div className="flex flex-wrap gap-2">
            {SUMMONS.map(summon => (
            <label key={summon} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
                <input
                type="checkbox"
                className="checkbox checkbox-sm mr-1"
                checked={summons.includes(summon)}
                onChange={() => handleToggle(summon)}
                disabled={!summons.includes(summon) && summons.length >= 3}
                />
                <span className="text-sm">{summon}</span>
            </label>
            ))}
        </div>
        </div>
    );
};
