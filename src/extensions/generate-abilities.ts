import type { Character } from "../models/character";
import { meetsAffinityLevel, summonContractLimit, type Affinity, type AffinityLevel } from "../models/affinity";
import type { Attack } from "../models/attack";
import { ANIMAL_MOVES_BY_SUMMON, getSpecializedAnimal } from "../models/summon";
import type { SubElement } from "../models/sub-element";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import { CREATION_SHAPES, CONTROL_ATTACKS, INFUSION_MOVES } from "../models/shapes";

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

    for (const sub of attackSubElements) {
        for (const affinity of player.affinities || []) {
            const baseAttacks = getBaseAttacksForAffinity(affinity, player, sub);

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

    return [...generateAnimalAbilities(player), ...limitAbilities(abilities, player)];
}

function generateAnimalAbilities(player: Character): Ability[] {
    if (player.transformation !== "Animal") return [];

    const summon = getSpecializedAnimal(player.summons, player.specialization);
    const moves = summon && ANIMAL_MOVES_BY_SUMMON[summon];
    if (!moves) return [];

    return INFUSION_MOVES.filter(move => moves.includes(move.name)).map(stats => ({
        name: stats.name,
        stats,
        recharge: stats.recharge,
        startup: stats.startup,
        cost: stats.cost,
        damageType: "force",
        status: [],
    }));
}

function getBaseAttacksForAffinity(affinity: Affinity, player: Character, sub: SubElement): Attack[] {
    const has = (required: Affinity, level: AffinityLevel) =>
        meetsAffinityLevel(player.affinities, player.affinityLevels, required, level);
    const complexShapes = ["Golem", "Creature"];

    switch (affinity) {
        case "Creation": {
            if (["body", "rubber"].includes(sub.id)) return [];

            const burst = CONTROL_ATTACKS.find(attack => attack.name === "Burst");
            const pure = burst && has("Creation", 1) ? [{ ...burst, name: "Pure Element" }] : [];
            const shapes = has("Creation", 2)
                ? CREATION_SHAPES.filter(attack =>
                    !complexShapes.includes(attack.name) || has("Creation", 3))
                : [];
            const geometry = CREATION_SHAPES.find(attack => attack.name === "Geometry");
            const spatial = geometry && has("Creation", 3) && sub.element !== "Space" &&
                player.elements.includes("Space")
                ? [{ ...geometry, name: "Spatial Creation" }]
                : [];
            return [...pure, ...shapes, ...spatial];
        }
        case "Control":
            return CONTROL_ATTACKS.filter(attack => {
                switch (attack.name) {
                    case "Extension":
                        return has("Control", 2) && (has("Creation", 2) || has("Infusion", 2));
                    case "Shape":
                        return has("Control", 3) ||
                            (has("Control", 1) && (has("Creation", 1) || has("Infusion", 1)));
                    case "Burst":
                        return has("Control", 3);
                    default:
                        return has("Control", 1);
                }
            });
        case "Infusion":
            return INFUSION_MOVES;
        case "Summon": {
            const creature = CREATION_SHAPES.find(attack => attack.name === "Creature");
            if (!creature || !has("Summon", 2) ||
                !player.affinities.some(other => other !== "Summon" && has(other, 1))) return [];

            return player.summons
                .slice(0, summonContractLimit(player.affinities, player.affinityLevels))
                .map(summon => ({ ...creature, name: summon }));
        }
    }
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
        (player.specialization === sub.id || player.specialization === sub.name) ||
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

// Expands player-selected sub-elements into attack sub-elements (no duplicates)
function resolveAttackSubElements(player: Character): SubElement[] {
    const result: SubElement[] = [];
    const visited = new Set();

    function add(id: string) {
        if (visited.has(id)) return;
        visited.add(id);

        const sub = SUB_ELEMENTS.find(se => se.id === id);
        if (!sub || !player.elements.includes(sub.element)) return;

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