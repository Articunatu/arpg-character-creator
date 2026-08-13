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

    const abilities: Ability[] = [];

    // Use resolver to expand selected sub-elements into attack sub-elements
    const attackSubElements = resolveAttackSubElements(player);

    const selectedAffinities = player.affinities || [];

    for (const sub of attackSubElements) {
        for (const affinity of selectedAffinities) {
            const baseAttacks = getBaseAttacksForAffinity(
                affinity,
                player.elements?.length ?? 0,
                selectedAffinities
            );

            for (const base of baseAttacks) {
                if (
                    affinity === "Infusion" &&
                    player.fightStyles?.length &&
                    !player.fightStyles.some(fs =>
                        base.name.toLowerCase().includes(fs.toLowerCase())
                    )
                ) continue;

                const ability = buildAbility(sub, base, player);

                if (!abilities.some(a => a.name === ability.name)) {
                    abilities.push(ability);
                }
            }
        }
    }

    return limitAbilities(abilities, player);
}

function getMaxShapesForElementCount(elementCount: number): number {
    // Scale down the number of available shapes based on element count
    // 1 element: 100%, 2 elements: 66%, 3 elements: 33%
    if (elementCount <= 1)
        return 100;
    if (elementCount === 2)
        return 66;
    return 33;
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

    const elementRatio = getMaxShapesForElementCount(elementCount) / 100;
    const selectionRatio = getAffinitySelectionScale(selectedAffinities);
    const densityModifier = Math.max(0.5, 1 - (getAffinityAbilityDensity(affinity) - 1) * 0.1);
    const effectivePercent = Math.min(
        100,
        Math.max(20, Math.round(elementRatio * selectionRatio * densityModifier * 100))
    );
    const maxAttacks = Math.max(1, Math.ceil((attacks.length * effectivePercent) / 100));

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

    if (
        player.specialization === sub.id ||
        player.specialization === base.name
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

// Helper to find an attack sub-element by id
export function findSubElementById(id: string): SubElement | undefined {
    return SUB_ELEMENTS.find(se => se.id === id);
}

// Expands player-selected sub-elements into attack sub-elements (no duplicates)
function resolveAttackSubElements(player: Character): SubElement[] {
    const result: SubElement[] = [];
    const visited = new Set();

    function add(id: string) {
        if (visited.has(id)) return;
        visited.add(id);

        const sub = SUB_ELEMENTS.find(se => se.id === id);
        if (!sub) return;

        result.push(sub);

        if (Array.isArray(sub.derivesInto)) {
            for (const child of sub.derivesInto) {
                add(child);
            }
        }
    }

    for (const id of player.subElements || []) {
        add(id);
    }

    return result;
}