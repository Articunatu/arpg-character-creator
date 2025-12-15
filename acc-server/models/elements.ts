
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
}

export interface SubElement {
    name: string;
    element: Element;
    modifiers?: ElementModifiers;
}


