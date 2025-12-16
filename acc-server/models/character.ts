import { Attack } from "./attack";
import { Element } from "./elements";
import { Equipment } from "./equipment";
import { Speciality } from "./speciality";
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
    learnableAttacks: Attack[];
    possibleSpecialities: Speciality[];
    associatedEquipment: Equipment;
    //skins: Skin[];
}