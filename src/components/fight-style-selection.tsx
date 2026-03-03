import React, { useState } from "react";
import { FIGHT_STYLES, type FightStyle } from "../models/fight-style";

interface FightStyleSelectionProps {
    selectedFightStyles?: FightStyle[];
    onChange?: (fightStyles: FightStyle[]) => void;
}

export const FightStyleSelection: React.FC<FightStyleSelectionProps> = ({ selectedFightStyles: selectedFightStyles = [], onChange }) => {
    const [fightStyles, setFightStyles] = useState<FightStyle[]>(selectedFightStyles);

    const fightStyleOptions = FIGHT_STYLES;

    const handleToggle = (fightStyle: FightStyle) => {
        let updated: FightStyle[];
        if (fightStyles.includes(fightStyle)) {
            updated = fightStyles.filter(e => e !== fightStyle);
        } else {
            if (fightStyles.length >= 3) return; 
            updated = [...fightStyles, fightStyle];
        }
        setFightStyles(updated);
        if (onChange) onChange(updated);
    };

    return (
        <div className="p-4">
            <h3 className="text-lg font-bold mb-2">Select between 1 and 3 fight styles, or none at all</h3>
            <div className="flex flex-wrap gap-2">
                {fightStyleOptions.map(fightStyle => (
                    <label key={fightStyle} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-sm mr-1"
                            checked={fightStyles.includes(fightStyle)}
                            onChange={() => handleToggle(fightStyle)}
                            disabled={!fightStyles.includes(fightStyle) && fightStyles.length >= 3}
                        />
                        <span className="text-sm">{fightStyle}</span>
                    </label>
                ))}
            </div>
            <div className="mt-4">
                <strong>Selected:</strong> {fightStyles.join(", ") || "None"}
            </div>
        </div>
    );
};

