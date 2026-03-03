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
        <div className="p-4">
            <h3 className="text-lg font-bold mb-2">Select between 1 and 3 affinities, or none at all</h3>
            <div className="flex flex-wrap gap-2">
                {affinityOptions.map(affinity => (
                    <label key={affinity} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-sm mr-1"
                            checked={affinities.includes(affinity)}
                            onChange={() => handleToggle(affinity)}
                            disabled={!affinities.includes(affinity) && affinities.length >= 3}
                        />
                        <span className="text-sm">{affinity}</span>
                    </label>
                ))}
            </div>
            <div className="mt-4">
                <strong>Selected:</strong> {affinities.join(", ") || "None"}
            </div>
        </div>
    );
};

