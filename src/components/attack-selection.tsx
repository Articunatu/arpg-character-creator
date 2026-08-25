import type { Character } from "../models/character";
import type { Ability } from "../extensions/generate-abilities";
import { generateAbilities } from "../extensions/generate-abilities";
import React from "react";

interface AttackSelectionProps {
    character: Character;
    selectedAttacks?: Ability[];
    onChange?: (attacks: Ability[]) => void;
}

export const AttackSelection: React.FC<AttackSelectionProps> = ({ character, selectedAttacks, onChange }) => {
    const abilities: Ability[] = generateAbilities(character);
    const [selected, setSelected] = React.useState<Ability[]>(selectedAttacks || []);

    const handleToggle = (ability: Ability) => {
        if (!selected.some(a => a.name === ability.name) && selected.length >= 8) {
            return;
        }
        const updated = selected.some(a => a.name === ability.name)
            ? selected.filter(a => a.name !== ability.name)
            : [...selected, ability];
        setSelected(updated);
        if (onChange) onChange(updated);
    };

    return (
        <div className="p-4">
            <h3 className="text-lg font-bold mb-2">Select up to 8 attacks</h3>
            {character.subElements.map((subElement) => {
                const subElementId = typeof subElement === "string" ? subElement : subElement.id;
                const subElementLabel = typeof subElement === "string" ? subElement : subElement.name;

                return (
                    <span key={subElementId} className="mb-2 me-2">
                        <strong>{subElementLabel.charAt(0).toUpperCase() + subElementLabel.slice(1)}:</strong> {abilities.filter(a => a.subElement.id === subElementId).length}
                    </span>
                );
            })}
            {character.affinities.map((affinity) => {
                const affinityId = affinity;
                const affinityLabel = affinity;

                return (
                    <span key={affinityId} className="mb-2 me-2">
                        <strong>{affinityLabel.charAt(0).toUpperCase() + affinityLabel.slice(1)}:</strong> {abilities.filter(a => a.affinity === affinityId).length}
                    </span>
                );
            })}
            <div className="flex flex-wrap gap-2">
                {abilities.map((ability) => (
                    <label
                        key={ability.name}
                        className={`flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition ${selected.some(a => a.name === ability.name) ? "ring-2 ring-primary" : ""}`}
                    >
                        <input
                            type="checkbox"
                            name="attackSelection"
                            value={ability.name}
                            checked={selected.some(a => a.name === ability.name)}
                            onChange={() => handleToggle(ability)}
                            className="checkbox checkbox-sm mr-1"
                            disabled={!selected.some(a => a.name === ability.name) && selected.length >= 8}
                        />
                        <span className="text-sm font-semibold">{ability.name}</span>
                        <span className="text-xs text-gray-400 ml-2">{ability.damageType}</span>
                        <span className="text-xs ml-2">DMG: {ability.stats.damage}</span>
                        <span className="text-xs ml-2">SPD: {ability.stats.speed}</span>
                        {ability.status.length > 0 && (
                            <span className="badge badge-outline badge-xs ml-2">{ability.status.join(", ")}</span>
                        )}
                    </label>
                ))}
            </div>
            <div className="mt-4">
                <strong>Selected:</strong> {selected.length > 0 ? selected.map(a => a.name).join(", ") : "None"}
            </div>
            {abilities.length === 0 && <div className="mt-2 text-sm text-gray-500">No attacks available for this character.</div>}
        </div>
    );
};