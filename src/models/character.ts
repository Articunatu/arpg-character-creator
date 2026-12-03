import type { Affinity, AffinityLevel } from "./affinity";
import type { Attack } from "./attack";
import type { Element } from "./elements";
import type { Equipment } from "./equipment";
import type { Speciality } from "./speciality";
import type { FightStyle } from "./fight-style";
import type { Summon } from "./summon";
import type { Transformation } from "./transformation";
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
    affinityLevels?: Partial<Record<Affinity, AffinityLevel>>;
    fightStyles: FightStyle[];
    learnableAttacks: Attack[];
    possibleSpecialities: Speciality[];
    associatedEquipment: Equipment | undefined;
    specialization: string;
    summons: Summon[];
    subElements: string[];
    transformation: Transformation | null;
    //skins: Skin[];
}