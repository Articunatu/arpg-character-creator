import React, { useState } from "react";
import { type Affinity } from "../models/affinity";
import { AFFINITIES } from "../models/affinity";

interface AffinitySelectionProps {
    selectedAffinities?: Affinity[];
    onChange?: (affinities: Affinity[]) => void;
}

export const AffinitySelection: React.FC<AffinitySelectionProps> = ({ selectedAffinities = [], onChange }) => {
    const [affinities, setAffinities] = useState<Affinity[]>(selectedAffinities);

    const affinityOptions = AFFINITIES;

    const handleToggle = (affinity: Affinity) => {
        let updated: Affinity[];
        if (affinities.includes(affinity)) {
            updated = affinities.filter(e => e !== affinity);
        } else {
            if (affinities.length >= 3) return; 
            updated = [...affinities, affinity];
        }
        setAffinities(updated);
        if (onChange) onChange(updated);
    };

    return (
        <div>
            <h3>Select between 1 and 3 affinities, or none at all</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {affinityOptions.map(affinity => (
                    <label key={affinity} style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <input
                            type="checkbox"
                            checked={affinities.includes(affinity)}
                            onChange={() => handleToggle(affinity)}
                            disabled={!affinities.includes(affinity) && affinities.length >= 3}
                        />
                        {affinity}
                    </label>
                ))}
            </div>
            <div style={{ marginTop: "1rem" }}>
                <strong>Selected:</strong> {affinities.join(", ") || "None"}
            </div>
        </div>
    );
};

