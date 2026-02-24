
export const Element = {
    Grass: "Grass",
    Fire: "Fire",
    Water: "Water",
    Ice: "Ice",
    Lightning: "Lightning",
    Air: "Air",
    Earth: "Earth",
    Metal: "Metal",
    Chemical: "Chemical",
    Ray: "Ray",
    Space: "Space"
} as const;

export type Element = typeof Element[keyof typeof Element];
