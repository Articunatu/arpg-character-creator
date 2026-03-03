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
        <div>
            <h3>Select between 1 and 3 fight styles, or none at all</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {fightStyleOptions.map(fightStyle => (
                    <label key={fightStyle} style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <input
                            type="checkbox"
                            checked={fightStyles.includes(fightStyle)}
                            onChange={() => handleToggle(fightStyle)}
                            disabled={!fightStyles.includes(fightStyle) && fightStyles.length >= 3}
                        />
                        {fightStyle}
                    </label>
                ))}
            </div>
            <div style={{ marginTop: "1rem" }}>
                <strong>Selected:</strong> {fightStyles.join(", ") || "None"}
            </div>
        </div>
    );
};

