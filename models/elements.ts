import { SpecialBehavior, StatusEffect } from "../status";

export enum Element {
    Grass = "Grass",
    Fire = "Fire",
    Water = "Water",
    Ice = "Ice",
    Lightning = "Lightning",
    Air = "Air",
    Earth = "Earth",
    Metal = "Metal",
    Chemical = "Chemical",
    Ray = "Ray",
    Space = "Space"
}

export interface ElementModifiers {
    damageMultiplier?: number;
    speedMultiplier?: number;
    costMultiplier?: number;
    rangeMultiplier?: number;
    startupMultiplier?: number;
    rechargeMultiplier?: number;
    hitboxMultiplier?: number;
    knockbackMultiplier?: number | number[];
}

export interface SubElement {
    id: string;            // unique id (snake_case)
    name: string;          // human name
    element: Element;
    modifiers?: ElementModifiers;
    status?: StatusEffect[];
    special?: SpecialBehavior;
    notes?: string;        // brief designer notes
}

