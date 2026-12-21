
export type Affinity =
    | "Control"
    | "Creation"
    | "Infusion"
    | "Summon";

export const AFFINITIES: Affinity[] = [
    "Control",
    "Creation",
    "Infusion",
    "Summon"
];
export type AffinityLevel = 0 |1 | 2 | 3 | 4;

export type AffinityCategory = {
    name: string;
    parent: Affinity | Affinity[];
    level: AffinityLevel | null;
}
// Affinity abilities collection
export const AFFINITY_ABILITIES: AffinityCategory[] = [
    { name: "Pure element", parent: "Creation", level: 1 },
    { name: "Shapes - Custom / Preselected", parent: "Creation", level: 2 },
    { name: '"Moving/Animated/Living" complex shape', parent: "Creation", level: 3 },
    { name: "(Spacial creation, like Amaterasu)", parent: "Creation", level: 3 },
    { name: "(Energize nearby element)", parent: "Control", level: 1 },
    { name: "Steering", parent: "Control", level: 1 },
    { name: "(Neutralize energy)", parent: "Control", level: 2 },
    { name: "Find element from ground / sky / nature (Dowsing)", parent: "Control", level: 2 },
    { name: "Shapes - Custom / Preselected", parent: "Control", level: 3 },
    { name: "Movement burst", parent: "Control", level: 3 },
    { name: "- Ryo 'Divided; 70/80% 1 part, 30/20% rest'", parent: "Infusion", level: 2 },
    { name: "- Specific body part - Ko '100%'", parent: "Infusion", level: 3 },
    { name: "(Levels for elements: ~3)", parent: "Infusion", level: 3 },
    { name: "Body - Ken '5% All body parts'", parent: "Infusion", level: 1 },
    { name: "Weapon", parent: "Infusion", level: 2 },
    { name: "Extension", parent: ["Control", "Creation"], level: 2 },
    { name: "Extension", parent: ["Control", "Infusion"], level: 2 },
    { name: "Logia", parent: ["Control", "Creation", "Infusion"], level: 4 }, 
    { name: "One contract", parent: "Summon", level: 0 },
    { name: "Combine with affinities", parent: "Summon", level: 2 },
    { name: "Multicontracts", parent: "Summon", level: 3 },
];

export const AFFINITY_LEVELS: Record<Affinity, readonly AffinityLevel[]> = {
    Creation: [1, 2, 3, 4],
    Control: [1, 2, 3, 4],
    Infusion: [1, 2, 3, 4],
    Summon: [0, 1, 2, 3],
};

export function deriveAffinityLevels(affinities: readonly Affinity[]): Partial<Record<Affinity, AffinityLevel>> {
    const selected = new Set(affinities);
    const level = selected.size === 1 ? 4 : selected.size === 2 ? 3 : 2;
    const levels: Partial<Record<Affinity, AffinityLevel>> = {};
    for (const affinity of selected) {
        levels[affinity] = affinity === "Summon" && level === 4 ? 3 : level;
    }
    return levels;
}

export function meetsAffinityLevel(
    affinities: readonly Affinity[],
    levels: Partial<Record<Affinity, AffinityLevel>> | undefined,
    affinity: Affinity,
    minimum: AffinityLevel,
): boolean {
    return affinities.includes(affinity) &&
        (levels?.[affinity] ?? AFFINITY_LEVELS[affinity][0]) >= minimum;
}

export function summonContractLimit(
    affinities: readonly Affinity[],
    levels: Partial<Record<Affinity, AffinityLevel>> | undefined,
): number {
    if (meetsAffinityLevel(affinities, levels, "Summon", 3)) return 3;
    return affinities.includes("Summon") ? 1 : 0;
}
