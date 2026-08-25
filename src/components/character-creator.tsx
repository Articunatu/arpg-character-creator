import { ElementSelection } from "./element-selection";
import type { Element } from "../models/elements";
import type { Character } from "../models/character";
import { useState } from 'react';
import { ClassSelection } from './class-selection';
import type { ClassInput } from '../models/class-input';
import { AffinitySelection } from './affinity-selection';
// import { CharacterAppearance } from './appearance-selection';
import type { Affinity } from '../models/affinity';
import type { FightStyle } from "../models/fight-style";
import { FightStyleSelection } from "./fight-style-selection";
import { SummonSelection } from "./summon-selection";
import type { Summon } from "../models/summon";
import { TransformationSelection } from "./transformation-selection";
import type { Transformation } from "../models/transformation";
import { SubElementSelection } from "./sub-element-selection";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";

import { AttackSelection } from "./attack-selection";
import type { Ability } from "../extensions/generate-abilities";

// type Option = {
//   id: string;
//   label: string;
//   src: string;
// };

// const faceOptions: Option[] = [
//   { id: 'face-1', label: 'Face 1', src: new URL('../assets/character/face-1.svg', import.meta.url).toString() },
//   { id: 'face-2', label: 'Face 2', src: new URL('../assets/character/face-2.svg', import.meta.url).toString() },
//   { id: 'face-3', label: 'Face 3', src: new URL('../assets/character/face-3.svg', import.meta.url).toString() },
// ];

// const eyeOptions: Option[] = [
//   { id: 'eyes-1', label: 'Eyes 1', src: new URL('../assets/character/eyes-1.svg', import.meta.url).toString() },
//   { id: 'eyes-2', label: 'Eyes 2', src: new URL('../assets/character/eyes-2.svg', import.meta.url).toString() },
//   { id: 'eyes-3', label: 'Eyes 3', src: new URL('../assets/character/eyes-3.svg', import.meta.url).toString() },
// ];

// const eyeBrowOptions: Option[] = [
//   { id: 'eyebrow-1', label: 'Eyebrow 1', src: new URL('../assets/character/eyebrow-1.svg', import.meta.url).toString() },
//   { id: 'eyebrow-2', label: 'Eyebrow 2', src: new URL('../assets/character/eyebrow-2.svg', import.meta.url).toString() },
//   { id: 'eyebrow-3', label: 'Eyebrow 3', src: new URL('../assets/character/eyebrow-3.svg', import.meta.url).toString() },
// ];

// const noseOptions: Option[] = [
//   { id: 'nose-1', label: 'Nose 1', src: new URL('../assets/character/nose-1.svg', import.meta.url).toString() },
//   { id: 'nose-2', label: 'Nose 2', src: new URL('../assets/character/nose-2.svg', import.meta.url).toString() },
//   { id: 'nose-3', label: 'Nose 3', src: new URL('../assets/character/nose-3.svg', import.meta.url).toString() },
// ];

// const hairOptions: Option[] = [
//   { id: 'hair-1', label: 'Hair 1', src: new URL('../assets/character/hair-1.svg', import.meta.url).toString() },
//   { id: 'hair-2', label: 'Hair 2', src: new URL('../assets/character/hair-2.svg', import.meta.url).toString() },
//   { id: 'hair-3', label: 'Hair 3', src: new URL('../assets/character/hair-3.svg', import.meta.url).toString() },
// ];


export function CharacterCreator() {
  const [selectedTransformation, setSelectedTransformation] = useState<Transformation | null>(null);
  const [selectedAttacks, setSelectedAttacks] = useState<Ability[]>([]);
  const [selectedSingle, setSelectedSingle] = useState<string>("");
  const [confirmed, setConfirmed] = useState(false);
  // const [faceId, setFaceId] = useState(faceOptions[0].id);
  // const [eyesId, setEyesId] = useState(eyeOptions[0].id);
  // const [hairId, setHairId] = useState(hairOptions[0].id);
  const [selectedElements, setSelectedElements] = useState<Element[]>([]);
  const [selectedAffinities, setSelectedAffinities] = useState<Affinity[]>([]);
  const [selectedFightStyles, setSelectedFightStyles] = useState<FightStyle[]>([]);
  const [selectedSummons, setSelectedSummons] = useState<Summon[]>([]);
  const [selectedSubElements, setSelectedSubElements] = useState<string[]>([]);
  const [classStats, setClassStats] = useState<ClassInput>({
    name: "",
    health: 3,
    strength: 3,
    toughness: 3,
    magic: 3,
    composition: 3,
    agility: 3,
  });

  // Example character object, could be expanded
  const character: Character = {
    id: "char-1",
    name: classStats.name || "New Character",
    health: classStats.health,
    strength: classStats.strength,
    toughness: classStats.toughness,
    magic: classStats.magic,
    composition: classStats.composition,
    agility: classStats.agility,
    elements: selectedElements,
    affinities: selectedAffinities,
    fightStyles: selectedFightStyles,
    learnableAttacks: [],
    possibleSpecialities: [],
    associatedEquipment: undefined,
    specialization: selectedSingle,
    summons: selectedSummons,
    subElements: selectedSubElements,
    transformation: selectedTransformation || null,
    };

    const attacks = selectedAttacks.map(a => ({
      name: a.name,
      damage: a.stats.damage,
      speed: a.stats.speed,
      cost: a.cost,
      damageType: a.damageType,
    }));

  return (
    <div className="card w-full max-w-3xl mx-auto bg-base-200 shadow-lg">
      <div className="card-body flex flex-col items-center gap-6">
        <h2 className="card-title text-2xl font-bold mb-2">Character Creator</h2>
        {/* Uncomment if you want appearance selection */}
        {/* <CharacterAppearance
          faceId={faceId}
          eyesId={eyesId}
          hairId={hairId}
          onFaceChange={setFaceId}
          onEyesChange={setEyesId}
          onHairChange={setHairId}
          faceOptions={faceOptions}
          eyeOptions={eyeOptions}
          hairOptions={hairOptions}
        /> */}

        <section className="w-full">
          <ElementSelection
            selectedElements={selectedElements}
            onChange={setSelectedElements}
          />
        </section>

        <section className="w-full">
          <SubElementSelection
            characterElements={selectedElements}
            selectedSubElements={selectedSubElements}
            onChange={setSelectedSubElements}
          />
        </section>

        <section className="w-full">
          <AffinitySelection
            selectedAffinities={selectedAffinities}
            onChange={setSelectedAffinities}
          />
        </section>

        <section className="w-full">
          <FightStyleSelection
            selectedFightStyles={selectedFightStyles}
            onChange={setSelectedFightStyles}
          />
        </section>

        <section className="w-full">
          <SummonSelection
            selectedSummons={selectedSummons}
            onChange={setSelectedSummons}
          />
        </section>


        <section className="w-full">
          <ClassSelection value={classStats} onChange={setClassStats} />
        </section>


        <section className="w-full">
          {[
            ...((character.subElements ?? []).map(id => {
              const se = SUB_ELEMENTS.find(s => s.id === id);
              return { id: `sub-${id}`, type: 'SubElement', value: se ? se.name : String(id) };
            })),
            ...character.affinities.map(a => ({ id: `affinity-${a}`, type: 'Affinity', value: a })),
            ...character.fightStyles.map(f => ({ id: `fight-${f}`, type: 'Fight Style', value: f })),
            ...character.summons.map(s => ({ id: `summon-${String(s)}`, type: 'Summon', value: String(s) })),
          ].map(option => (
            <label key={option.id} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
              <input
                type="radio"
                name="singleSelection"
                value={option.value}
                checked={selectedSingle === option.value}
                onChange={() => setSelectedSingle(option.value)}
                className="radio radio-primary mr-1"
              />
              <span className="text-sm">{option.value}</span>
              <span className="badge badge-outline badge-xs ml-1">{option.type}</span>
            </label>
          ))}
        </section>

        {character.specialization && (
          <section className="w-full">
            <TransformationSelection
              character={character}
              value={selectedTransformation}
              onChange={setSelectedTransformation}
            />
          </section>
        )}

        {character.transformation && (
          <section className="w-full">
            <AttackSelection
              character={character}
              selectedAttacks={selectedAttacks}
              onChange={setSelectedAttacks}
            />
          </section>
        )}

        <div className="w-full flex justify-center">
          <button
            type="button"
            onClick={() => {
              alert(`Selected:\nElements: ${selectedElements.join(", ")}\nAffinities: ${selectedAffinities.join(", ")}\nFight Styles: ${selectedFightStyles.join(", ")}\nAttacks: ${selectedAttacks.map(a => a.name).join(", ")}`);
              setConfirmed(true);
            }}
            className="btn btn-primary btn-wide"
          >
            Confirm
          </button>
        </div>
        <div className="mt-4 text-sm text-base-content w-full">
          <strong>Character object:</strong>
          <pre
            className={
              `${!confirmed ? "mockup-code " : ""}bg-base-100 p-2 rounded-md overflow-x-auto border border-base-300 mt-2`
            }
          >
            {JSON.stringify(
              confirmed ? { ...character, attacks } : character,
              null,
              2
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
