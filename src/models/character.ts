import type { Affinity } from "./affinity";
import type { Attack } from "./attack";
import type { Element } from "./elements";
import type { Equipment } from "./equipment";
import type { Speciality } from "./speciality";
import type { FightStyle } from "./fight-style";
import type { Summon } from "./summon";
import type { Transformation } from "./transformation";
import type { SubElement } from "./sub-element";
// import { Skin } from "./skin";

export interface Character {
    id: string;
    name: string;
    health: number;
    strength: number;
    toughness: number;
    magic: number;
    composition: number;
    agility: number;
    elements: Element[];
    affinities: Affinity[];
    fightStyles: FightStyle[];
    learnableAttacks: Attack[];
    possibleSpecialities: Speciality[];
    elementAffinities?: Map<SubElement | string, Affinity>;
    associatedEquipment: Equipment | undefined;
    specialization?: Speciality | string | null;
    summons: Summon[];
    subElements: Array<SubElement | string>;
    transformation: Transformation | null;
    //skins: Skin[];
}