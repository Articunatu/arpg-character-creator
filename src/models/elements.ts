import type { StatusEffect } from "./status-effect";
import type { SpecialBehavior } from "./special-behavior";
import type { ElementModifiers } from "./element-modifiers";

export type Element =
    | "Grass"
    | "Fire"
    | "Water"
    | "Ice"
    | "Lightning"
    | "Air"
    | "Earth"
    | "Metal"
    | "Chemical"
    | "Ray"
    | "Space";

export const ELEMENTS: Element[] = [
    "Grass",
    "Fire",
    "Water",
    "Ice",
    "Lightning",
    "Air",
    "Earth",
    "Metal",
    "Chemical",
    "Ray",
    "Space",
];

export interface SubElement {
    id: string;            // unique id (snake_case)
    name: string;          // human name
    element: Element;
    /**
     * Optional damage type for this sub-element (e.g., "force", "thermal").
     * If not set, fallback logic should be used.
     */
    damageType?: string;
    // modifiers?: ElementModifiers;
    // status?: StatusEffect[];
    // special?: SpecialBehavior;
    // notes?: string;        // brief designer notes
}

