import React from "react";
import type { Transformation } from "../models/transformation";
import type { Character } from "../models/character";
import { Summon } from "../models/summon";
import { FIGHT_STYLES, type FightStyle } from "../models/fight-style";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";

interface TransformationSelectionProps {
  character: Character;
  value: Transformation | null;
  onChange: (transformation: Transformation) => void;
}

export const TransformationSelection: React.FC<TransformationSelectionProps> = ({ character, value, onChange }) => {
  const availableTransformations = (): Transformation[] => {
    let availableTransformations: Transformation[] = [
      "Aura", "Cloak",  "Item", "Weapon", "Animal", "Golem", "Area", "Suit", "Armor", "Giant"
    ];  

    // availableTransformations = availableTransformations.sort((t1, t2) => t1.localeCompare(t2));

    const summonValues = Object.values(Summon).slice(0, -2);
    if (!summonValues.includes(character.specialization)) {
      availableTransformations = availableTransformations.filter(t => t !== "Animal");
    }

    if (character.elements.length !== 1 || !SUB_ELEMENTS.map(s => s.name).includes(character.specialization)) {
      availableTransformations = availableTransformations.filter(t => t !== "Golem" && t !== "Area");
    }

    if (!FIGHT_STYLES.includes(character.specialization as FightStyle)) {
      availableTransformations = availableTransformations.filter(t => t !== "Weapon");
    }

    return availableTransformations;
  }
  return (
    <div className="p-4">
      <h3 className="text-lg font-bold mb-2">Select a Transformation</h3>
      <div className="flex flex-wrap gap-2">
        {availableTransformations().map(transformation => (
          <label key={transformation} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
            <input
              type="radio"
              className="radio radio-primary mr-1"
              name="transformation"
              value={transformation}
              checked={value === transformation}
              onChange={() => onChange(transformation)}
            />
            <span className="text-sm">{transformation}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
