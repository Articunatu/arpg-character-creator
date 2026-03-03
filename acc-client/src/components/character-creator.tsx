import { ElementSelection } from "./element-selection";
import type { Element } from "../models/elements";
import type { Character } from "../models/character";
import {  useState } from 'react';
import { AffinitySelection } from './affinity-selection';
import { CharacterAppearance } from './appearance-selection';
import type { Affinity } from '../models/affinity';
import type { FightStyle } from "../models/fight-style";
import { FightStyleSelection } from "./fight-style-selection";

type Option = {
  id: string;
  label: string;
  src: string;
};

const faceOptions: Option[] = [
  { id: 'face-1', label: 'Face 1', src: new URL('../assets/character/face-1.svg', import.meta.url).toString() },
  { id: 'face-2', label: 'Face 2', src: new URL('../assets/character/face-2.svg', import.meta.url).toString() },
  { id: 'face-3', label: 'Face 3', src: new URL('../assets/character/face-3.svg', import.meta.url).toString() },
];

const eyeOptions: Option[] = [
  { id: 'eyes-1', label: 'Eyes 1', src: new URL('../assets/character/eyes-1.svg', import.meta.url).toString() },
  { id: 'eyes-2', label: 'Eyes 2', src: new URL('../assets/character/eyes-2.svg', import.meta.url).toString() },
  { id: 'eyes-3', label: 'Eyes 3', src: new URL('../assets/character/eyes-3.svg', import.meta.url).toString() },
];

const hairOptions: Option[] = [
  { id: 'hair-1', label: 'Hair 1', src: new URL('../assets/character/hair-1.svg', import.meta.url).toString() },
  { id: 'hair-2', label: 'Hair 2', src: new URL('../assets/character/hair-2.svg', import.meta.url).toString() },
  { id: 'hair-3', label: 'Hair 3', src: new URL('../assets/character/hair-3.svg', import.meta.url).toString() },
];

export function CharacterCreator() {
  const [faceId, setFaceId] = useState(faceOptions[0].id);
  const [eyesId, setEyesId] = useState(eyeOptions[0].id);
  const [hairId, setHairId] = useState(hairOptions[0].id);
  const [selectedElements, setSelectedElements] = useState<Element[]>([]);
  const [selectedAffinities, setSelectedAffinities] = useState<Affinity[]>([]);
  const [selectedFightStyles, setSelectedFightStyles] = useState<FightStyle[]>([]);

  // Example character object, could be expanded
  const character: Character = {
    id: "char-1",
    name: "New Character",
    health: 100,
    strength: 10,
    toughness: 10,
    magic: 10,
    composition: 10,
    agility: 10,
    elements: selectedElements,
    affinities: selectedAffinities,
    fightStyles: selectedFightStyles,
    learnableAttacks: [],
    possibleSpecialities: [],
    associatedEquipment: undefined as any,
  };


  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <h2 style={{ margin: 0 }}>Character Creator</h2>
{/* 
      <CharacterAppearance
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

      <ElementSelection
        selectedElements={selectedElements}
        onChange={setSelectedElements}
      />

      <AffinitySelection
        selectedAffinities={selectedAffinities}
        onChange={setSelectedAffinities}
      />

      <FightStyleSelection
        selectedFightStyles={selectedFightStyles}
        onChange={setSelectedFightStyles}
      />

      <button
        type="button"
        onClick={() => {
          alert(`Selected: ${faceId}, ${eyesId}, ${hairId}\nElements: ${selectedElements.join(", ")}\nAffinities: ${selectedAffinities.join(", ")}\nFight Styles: ${selectedFightStyles.join(", ")}`);
        }}
        style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
      >
        Confirm
      </button>
      <div style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#555" }}>
        <strong>Character object:</strong>
        <pre style={{ background: "#f8f8f8", padding: "0.5rem", borderRadius: "6px" }}>{JSON.stringify(character, null, 2)}</pre>
      </div>
    </div>
  );
}
