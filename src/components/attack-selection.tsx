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

    // Precompute counts and grouping: by element, by affinity, and by element+affinity
    const elementIds = character.subElements.map(se => typeof se === "string" ? se : se.id);
    const affinityIds = character.affinities;

    const elementCounts: Record<string, number> = {};
    const affinityCounts: Record<string, number> = {};
    const elementAffinityCounts: Record<string, Record<string, number>> = {};

    for (const id of elementIds) {
        elementCounts[id] = 0;
        elementAffinityCounts[id] = {};
        for (const aff of affinityIds) {
            elementAffinityCounts[id][aff] = 0;
        }
    }
    for (const aff of affinityIds) {
        affinityCounts[aff] = 0;
    }

    abilities.forEach(a => {
        const elId = a.subElement.id;
        const aff = a.affinity;
        if (!elementCounts[elId]) elementCounts[elId] = 0;
        elementCounts[elId]++;

        if (!affinityCounts[aff]) affinityCounts[aff] = 0;
        affinityCounts[aff]++;

        elementAffinityCounts[elId] ??= {};
        elementAffinityCounts[elId][aff] ??= 0;
        elementAffinityCounts[elId][aff]++;
    });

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
            <div className="mb-3">
                <div className="mb-1">
                    <strong>Elements:</strong>
                    {character.subElements.map((subElement) => {
                        const subElementId = typeof subElement === "string" ? subElement : subElement.id;
                        const subElementLabel = typeof subElement === "string" ? subElement : subElement.name;
                        return (
                            <span key={subElementId} className="ms-2 me-2">
                                {subElementLabel.charAt(0).toUpperCase() + subElementLabel.slice(1)}: {elementCounts[subElementId] ?? 0}
                            </span>
                        );
                    })}
                </div>
                <div className="mb-1">
                    <strong>Affinities:</strong>
                    {affinityIds.map((aff) => (
                        <span key={aff} className="ms-2 me-2">
                            {aff.charAt(0).toUpperCase() + aff.slice(1)}: {affinityCounts[aff] ?? 0}
                        </span>
                    ))}
                </div>
                <div>
                    <strong>Element + Affinity:</strong>
                    {elementIds.map(elId => (
                        Object.keys(elementAffinityCounts[elId] || {}).map(aff => {
                            const cnt = elementAffinityCounts[elId][aff];
                            if (!cnt) return null;
                            const elLabel = (character.subElements.find(se => (typeof se === 'string' ? se : se.id) === elId) as any)?.name ?? elId;
                            return (
                                <span key={`${elId}-${aff}`} className="ms-2 me-2">
                                    {elLabel.charAt(0).toUpperCase() + elLabel.slice(1)} / {aff.charAt(0).toUpperCase() + aff.slice(1)}: {cnt}
                                </span>
                            );
                        })
                    ))}
                </div>
            </div>

            {/* Grouped listing: element -> affinity -> abilities */}
            <div className="space-y-3">
                {character.subElements.map((subElement) => {
                    const subElementId = typeof subElement === "string" ? subElement : subElement.id;
                    const subElementLabel = typeof subElement === "string" ? subElement : subElement.name;
                    const elementAbilities = abilities.filter(a => a.subElement.id === subElementId);
                    if (elementAbilities.length === 0) return null;
                    return (
                        <div key={subElementId}>
                            <h4 className="font-semibold">{subElementLabel.charAt(0).toUpperCase() + subElementLabel.slice(1)} ({elementCounts[subElementId] ?? 0})</h4>
                            <div className="mt-1">
                                {affinityIds.map((aff) => {
                                    const group = elementAbilities.filter(a => a.affinity === aff);
                                    if (group.length === 0) return null;
                                    return (
                                        <div key={`${subElementId}-${aff}`} className="mb-2">
                                            <div className="text-sm font-medium mb-1">{aff.charAt(0).toUpperCase() + aff.slice(1)} ({group.length})</div>
                                            <div className="flex flex-wrap gap-2">
                                                {group.map(ability => (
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
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="mt-4">
                <strong>Selected:</strong> {selected.length > 0 ? selected.map(a => a.name).join(", ") : "None"}
            </div>
            {abilities.length === 0 && <div className="mt-2 text-sm text-gray-500">No attacks available for this character.</div>}
        </div>
    );
};