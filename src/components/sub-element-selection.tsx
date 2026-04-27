import React, { useState } from "react";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import type { Element } from "../models/elements";


interface SubElementSelectionProps {
    characterElements: Element[];
    selectedSubElements?: string[]; // array of sub-element ids
    onChange?: (elements: string[]) => void;
}


export const SubElementSelection: React.FC<SubElementSelectionProps> = ({ characterElements, selectedSubElements: selectedSubElementsProp = [], onChange }) => {
    const [subElements, setSubElements] = useState<string[]>(selectedSubElementsProp);

    // Only show sub-elements whose main element is in characterElements
    const subElementOptions = SUB_ELEMENTS.filter(se => characterElements.includes(se.element));

    const handleToggle = (id: string) => {
        let updated: string[];
        if (subElements.includes(id)) {
            updated = subElements.filter(e => e !== id);
        } else {
            if (subElements.length >= 3) return;
            updated = [...subElements, id];
        }
        setSubElements(updated);
        if (onChange) onChange(updated);
    };

    return (
        <div className="p-4">
            <h3 className="text-lg font-bold mb-2">Select between 1 and 3 sub-elements, or none at all</h3>
            <div className="flex flex-wrap gap-2">
                {subElementOptions.map(se => (
                    <label key={se.id} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-sm mr-1"
                            checked={subElements.includes(se.id)}
                            onChange={() => handleToggle(se.id)}
                            disabled={!subElements.includes(se.id) && subElements.length >= 3}
                        />
                        <span className="text-sm">{se.name}</span>
                        <span className="text-xs text-gray-400">({se.element})</span>
                    </label>
                ))}
            </div>
            <div className="mt-4">
                <strong>Selected:</strong> {subElements.length > 0 ? subElementOptions.filter(se => subElements.includes(se.id)).map(se => se.name).join(", ") : "None"}
            </div>
        </div>
    );
};

