import type { Character } from "../models/character";
import type { Attack } from "../models/attack";
import type { SubElement } from "../models/sub-element";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import { CREATION_SHAPES, CONTROL_ATTACKS, INFUSION_MOVES } from "../models/shapes";
import { AFFINITY_ABILITIES, type Affinity } from "../models/affinity";

export type Ability = {
    name: string;
    stats: Attack;
    recharge: number;
    startup: number;
    cost: number;
    damageType: string;
    status: string[];
};

export function generateAbilities(player: Character): Ability[] {
    setBalanceCountersOfCharacterSubElements(player);

    const abilities: Ability[] = [];

    // Use resolver to expand selected sub-elements into attack sub-elements
    const attackSubElements = resolveAttackSubElements(player);

    const selectedAffinities = player.affinities || [];

    for (const sub of attackSubElements) {
        for (const affinity of selectedAffinities) {
            const baseAttacks = getBaseAttacksForAffinity(
                affinity,
                player.subElements.length,
                selectedAffinities
            );

            for (const base of baseAttacks) {
                if (affinity === "Infusion") {
                    const hasSelectedFightStyle = player.fightStyles?.length > 0;
                    const matchesSelectedFightStyle = player.fightStyles?.some(fs =>
                        base.name.toLowerCase().includes(fs.toLowerCase())
                    );

                    if (!hasSelectedFightStyle || !matchesSelectedFightStyle) continue;
                }

                const ability = buildAbility(sub, base, player);

                if (!abilities.some(a => a.name === ability.name)) {
                    abilities.push(ability);
                }
            }
        }
    }

    return limitAbilities(abilities, player);
}

function setBalanceCountersOfCharacterSubElements(player: Character): void {
    const selectedSubElements = player.subElements ?? [];
    const selectedAffinities = player.affinities ?? [];
    const specializationName = getSpecializationName(player.specialization);

    const matchesAffinitySpecialization = (sub: SubElement): boolean => {
        if (!specializationName) return false;
        const affinityForSub = player.elementAffinities?.get(sub) ?? player.elementAffinities?.get(sub.id) ?? null;
        return affinityForSub === specializationName;
    };

    const matchesSubElementSpecialization = (sub: SubElement): boolean => {
        if (!specializationName) return false;
        return sub.id === specializationName || sub.name === specializationName;
    };

    const assignMixedCaseValues = (sub: SubElement, specializedAffinityValue: number, specializedSubValue: number, defaultAffinityValue: number, defaultSubValue: number) => {
        const affinityMatch = matchesAffinitySpecialization(sub);
        const subElementMatch = matchesSubElementSpecialization(sub);

        if (affinityMatch && !subElementMatch) {
            sub.balanceModifier = specializedAffinityValue;
            return;
        }

        if (subElementMatch && !affinityMatch) {
            sub.balanceModifier = specializedSubValue;
            return;
        }

        if (affinityMatch && subElementMatch) {
            sub.balanceModifier = specializedSubValue;
            return;
        }

        sub.balanceModifier = defaultAffinityValue;
    };

    if (selectedSubElements.length <= 1 || selectedAffinities.length <= 1) {
        for (const entry of selectedSubElements) {
            const sub = resolveSubElement(entry);
            if (sub) sub.balanceModifier = 33;
        }
        return;
    }

    if (selectedSubElements.length === 2 && selectedAffinities.length === 2) {
        for (const entry of selectedSubElements) {
            const sub = resolveSubElement(entry);
            if (!sub) continue;

            const affinityForSub = player.elementAffinities?.get(sub) ?? player.elementAffinities?.get(sub.id) ?? null;
            const isSpecializedPair = Boolean(specializationName) && affinityForSub === specializationName;
            sub.balanceModifier = isSpecializedPair ? 33 : 16;
        }
        return;
    }

    if (selectedSubElements.length === 2 && selectedAffinities.length >= 3) {
        for (const entry of selectedSubElements) {
            const sub = resolveSubElement(entry);
            if (!sub) continue;

            assignMixedCaseValues(sub, 20, 25, 13, 12);
        }
        return;
    }

    if (selectedSubElements.length >= 3 && selectedAffinities.length === 2) {
        for (const entry of selectedSubElements) {
            const sub = resolveSubElement(entry);
            if (!sub) continue;

            assignMixedCaseValues(sub, 20, 25, 13, 12);
        }
        return;
    }

    if (selectedSubElements.length >= 3 && selectedAffinities.length >= 3) {
        for (const entry of selectedSubElements) {
            const sub = resolveSubElement(entry);
            if (!sub) continue;

            assignMixedCaseValues(sub, 20, 25, 13, 12);
        }
        return;
    }

    for (const entry of selectedSubElements) {
        const sub = resolveSubElement(entry);
        if (!sub) continue;

        assignMixedCaseValues(sub, 20, 25, 13, 12);
    }
}

function resolveSubElement(entry: SubElement | string): SubElement | undefined {
    if (typeof entry === "string") {
        return SUB_ELEMENTS.find(se => se.id === entry);
    }

    return entry;
}

function getAffinitySelectionScale(selectedAffinities: Affinity[]): number {
    if (selectedAffinities.length <= 1) return 1;
    if (selectedAffinities.length === 2) return 0.66;
    return 0.33;
}

function getAffinityAbilityDensity(affinity: Affinity): number {
    return AFFINITY_ABILITIES.reduce((total, category) => {
        const parents = Array.isArray(category.parent) ? category.parent : [category.parent];
        return total + (parents.includes(affinity) ? 1 : 0);
    }, 0);
}

function getBaseAttacksForAffinity(
    affinity: Affinity,
    elementCount: number = 1,
    selectedAffinities: Affinity[] = []
): Attack[] {
    let attacks: Attack[] = [];

    switch (affinity) {
        case "Creation":
            attacks = CREATION_SHAPES;
            break;
        case "Control":
            attacks = CONTROL_ATTACKS;
            break;
        case "Infusion":
            attacks = INFUSION_MOVES;
            break;
        case "Summon":
            attacks = CREATION_SHAPES.filter(a =>
                ["Creature", "Golem"].includes(a.name)
            );
            break;
        default:
            return [];
    }

    const elementPenalty = Math.min(0.4, Math.max(0, (elementCount - 1) * 0.2));
    const affinityPenalty = Math.min(0.4, Math.max(0, (selectedAffinities.length - 1) * .33));
    const retainedRatio = Math.max(0.35, 1 - elementPenalty - affinityPenalty);
    const maxAttacks = Math.max(1, Math.ceil(attacks.length * retainedRatio));

    return attacks.slice(0, maxAttacks);
}

function applyModifiers(base: Attack, sub: SubElement): Attack {
    const m = sub.modifiers ?? {};

    return {
        ...base,
        damage: Math.round(base.damage * (m.damageMultiplier ?? 1)),
        speed: Math.round(base.speed * (m.speedMultiplier ?? 1)),
        range: Math.round(base.range * (m.rangeMultiplier ?? 1)),
        knockback: Math.round(base.knockback * (m.knockbackMultiplier ?? 1)),
        lasting: Math.round(base.lasting * (m.durationMultiplier ?? 1)),
        cost: Math.round(base.cost * (m.costMultiplier ?? 1)),
        startup: base.startup,
        recharge: base.recharge,
        hitbox: base.hitbox,
        isMovement: base.isMovement,
        isContact: base.isContact,
        hasTarget: base.hasTarget,
    };
}

function computeDerived(stats: Attack) {
    return {
        recharge: Math.round(
            stats.damage * 0.4 +
            stats.range * 0.3 +
            stats.lasting * 0.4
        ),
        startup: Math.max(1, Math.round((stats.damage + stats.knockback) / 6)),
    };
}

function computeCost(baseCost: number, sub: SubElement, stats: Attack) {
    let cost =
        baseCost +
        stats.damage * 0.2 +
        stats.range * 0.15 +
        stats.lasting * 0.2;

    if (sub.status?.length) cost += 1;

    return Math.round(cost);
}

function buildAbility(sub: SubElement, base: Attack, player: Character): Ability {
    const stats = applyModifiers(base, sub);

    // Control-type bonus
    if (
        base.name.includes("Wall") ||
        base.name.includes("Storm") ||
        base.name.includes("Pillar")
    ) {
        stats.lasting += 2;
    }

    const derived = computeDerived(stats);
    let cost = computeCost(stats.cost, sub, stats);

    const specializationName = getSpecializationName(player.specialization);
    if (
        specializationName === sub.id ||
        specializationName === base.name
    ) {
        stats.damage += 2;
        cost = Math.max(0, cost - 1);
        derived.recharge = Math.max(1, derived.recharge - 1);
    }

    return {
        name: `${sub.name} ${base.name}`,
        stats,
        recharge: derived.recharge,
        startup: derived.startup,
        cost,
        damageType: sub.damageType ?? "hybrid",
        status: sub.status ?? [],
    };
}

function limitAbilities(abilities: Ability[], player: Character): Ability[] {
    let max = 100;
    max -= Math.floor((player.elements?.length ?? 0) / 2);
    max -= Math.floor((player.affinities?.length ?? 0) / 2);
    max -= Math.floor((player.fightStyles?.length ?? 0) / 2);
    max = Math.max(4, max);

    return abilities
        .sort((a, b) => powerScore(b) - powerScore(a))
        .slice(0, max);
}

function powerScore(a: Ability) {
    return (
        a.stats.damage * 1.4 +
        a.stats.range * 1.2 +
        a.stats.speed +
        a.stats.knockback +
        a.stats.lasting * 1.1
    );
}

function getSpecializationName(specialization: Character["specialization"]): string {
    if (typeof specialization === "string") return specialization;
    if (!specialization || typeof specialization !== "object") return "";
    return typeof specialization.name === "string" ? specialization.name : "";
}

// Helper to find an attack sub-element by id
export function findSubElementById(id: string): SubElement | undefined {
    return SUB_ELEMENTS.find(se => se.id === id);
}

// Expands player-selected sub-elements into attack sub-elements (no duplicates)
function resolveAttackSubElements(player: Character): SubElement[] {
    const result: SubElement[] = [];
    const visited = new Set<string>();

    function add(entry: SubElement | string) {
        const id = typeof entry === "string" ? entry : entry.id;
        if (visited.has(id)) return;
        visited.add(id);

        const sub = resolveSubElement(entry);
        if (!sub) return;

        result.push(sub);

        if (Array.isArray(sub.derivesInto)) {
            for (const child of sub.derivesInto) {
                add(child);
            }
        }
    }

    for (const entry of player.subElements || []) {
        add(entry);
    }

    return result;
}