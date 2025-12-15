export * from "./attack";
export * from "./element";
export * from "./statusEffect";
export * from "./specialKind";
export * from "./specialBehavior";
export * from "./elementModifiers";
export * from "./subElement";

// --- Synergy Resolver ---
export interface SynergyResult {
    name: string;
    damageMultiplier?: number;
    status?: StatusEffect[];
    special?: SpecialBehavior;
}

export function resolveSynergy(a: SubElement, b: SubElement): SynergyResult | null {
    const key = `${a.element}-${b.element}`;
    switch (key) {
        case "Water-Lightning":
        case "Lightning-Water":
            return {
                name: "Electrocuted",
                damageMultiplier: 1.25,
                status: [{ name: "Stun", duration: 0.6 }],
            };
        case "Fire-Chemical":
        case "Chemical-Fire":
            return {
                name: "Ignited Toxins",
                damageMultiplier: 1.35,
                status: [{ name: "Poison", duration: 3 }],
            };
        case "Ice-Water":
        case "Water-Ice":
            return {
                name: "Frozen Solid",
                damageMultiplier: 1.1,
                status: [{ name: "Freeze", duration: 1.2 }],
            };
        case "Fire-Air":
        case "Air-Fire":
            return {
                name: "Firestorm",
                damageMultiplier: 1.2,
                special: { type: "AoE", radius: 2 },
            };
        case "Earth-Metal":
        case "Metal-Earth":
            return {
                name: "Shrapnel Burst",
                special: { type: "MultiHit", chains: 3 },
            };
        case "Space-Lightning":
        case "Lightning-Space":
            return {
                name: "Dimensional Overload",
                damageMultiplier: 1.5,
                status: [{ name: "Chaos", duration: 2 }],
            };
        default:
            return null;
    }
}

// --- Visualization Helper ---
export function visualizeAttackWithElement(base: Attack, sub: SubElement): string {
    const mods = sub.modifiers || {};

    const applied = {
        damage: base.damage * (mods.damage ?? 1),
        cost: base.cost * (mods.cost ?? 1),
        range: base.range * (mods.range ?? 1),
        speed: base.speed * (mods.speed ?? 1),
        startup: base.startup * (mods.startup ?? 1),
        recharge: base.recharge * (mods.recharge ?? 1),
        hitbox: base.hitbox.map(h => h * (mods.hitbox ?? 1)),
        knockback: Array.isArray(base.knockback)
            ? base.knockback.map(k => k * (mods.knockback ?? 1))
            : base.knockback * (mods.knockback ?? 1),
    };

    return `Attack Visualization (with ${sub.name})
` +
        `Damage: ${applied.damage.toFixed(2)}
` +
        `Range: ${applied.range.toFixed(2)}
` +
        `Speed: ${applied.speed.toFixed(2)}
` +
        `Startup: ${applied.startup.toFixed(2)}
` +
        `Recharge: ${applied.recharge.toFixed(2)}
` +
        `Cost: ${applied.cost.toFixed(2)}
` +
        `Knockback: ${Array.isArray(applied.knockback) ? applied.knockback.join(', ') : applied.knockback.toFixed(2)}`;
}
