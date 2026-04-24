import type { SubElement } from "./elements";
import { Element } from "./elements";
import type { StatusEffect } from "./status-effect";

// knockback added to the Attack interface
// A Synergy Resolver system that returns combined effects for elemental pairs
// A Visualization Helper that prints modified stats for any attack + sub-element combo
// If you'd like, I can also add:
// Optional upgrades

// ✅ A synergy map you can extend easily
// ✅ Auto-generated synergy combinations
// ✅ A damage simulator (DPS calculator)
// ✅ Procedural stat-balancing tool
// ✅ Visual graph (ASCII or JSON) for elemental relationships
// ✅ Attack-builder GUI mockup (React)

export const SUB_ELEMENT_ATTACKS: SubElement[] = [
    // --- GRASS ---
    {
        id: "wood",
        name: "Wood",
        element: Element.Grass,
        modifiers: { rangeMultiplier: 1.15, speedMultiplier: 0.9, damageMultiplier: 1.05 },
        status: ["Bleed"],
        notes: "Projectiles or thorn-type hits with slightly increased range, slower speed, and small bleed.",
    },
    {
        id: "leaf",
        name: "Leaf / Paper / Hair",
        element: Element.Grass,
        modifiers: { speedMultiplier: 1.15, damageMultiplier: 0.85 },
        status: ["Bleed"],
        notes: "Fast, low-damage attacks; flavor for fragile projectiles.",
    },
    {
        id: "pollen",
        name: "Pollen",
        element: Element.Grass,
        modifiers: { damageMultiplier: 0.7, rangeMultiplier: 1.05 },
        status: ["Blind", "Confuse"],
        special: { kind: "AoE", params: { radius: 2, duration: 3 } },
        notes: "AoE cloud that applies blindness/confusion over time.",
    },
    {
        id: "fruit",
        name: "Fruit",
        element: Element.Grass,
        modifiers: { damageMultiplier: 1.0, costMultiplier: 1.05 },
        special: { kind: "HealOnHit", params: { percentHeal: 0.06 } },
        notes: "Attacks that heal the user a small fraction on hit.",
    },
    {
        id: "web",
        name: "Web / Silk",
        element: Element.Grass,
        modifiers: { damageMultiplier: 0.85, speedMultiplier: 0.85 },
        status: ["Snare", "Slow"],
        special: { kind: "Trap", params: { snareDuration: 2 } },
        notes: "Snare/trap mechanics; slows and roots targets.",
    },
    {
        id: "garn",
        name: "Garn",
        element: Element.Grass,
        modifiers: { damageMultiplier: 0.9, speedMultiplier: 0.9, hitboxMultiplier: 1.1 },
        special: { kind: "ExplodeOnDeath", params: { radius: 1.5, damagePercent: 0.5 } },
        notes: "Seed/shrapnel explosive behavior on death or impact.",
    },

    // --- FIRE ---
    {
        id: "flames",
        name: "Flames",
        element: Element.Fire,
        modifiers: { damageMultiplier: 1.05, startupMultiplier: 0.95 },
        status: ["Burn"],
        notes: "Standard fire: small DoT and slightly faster activation.",
    },
    {
        id: "heat",
        name: "Heat",
        element: Element.Fire,
        modifiers: { damageMultiplier: 0.9, costMultiplier: 0.9 },
        status: ["ArmorShred"],
        notes: "Heat that weakens armor/defenses rather than high raw damage.",
    },
    {
        id: "lava",
        name: "Lava",
        element: Element.Fire,
        modifiers: { damageMultiplier: 1.45, speedMultiplier: 0.7, costMultiplier: 1.2 },
        status: ["Burn", "Slow"],
        special: { kind: "AoE", params: { radius: 2.0, lingeringDamage: 0.2 } },
        notes: "High damage, slow, leaves damaging ground.",
    },

    // --- WATER ---
    {
        id: "water",
        name: "Water",
        element: Element.Water,
        modifiers: { damageMultiplier: 0.8, rangeMultiplier: 1.05 },
        special: { kind: "Push", params: { force: 1 } },
        notes: "Balanced; can push targets or create flow effects.",
    },
    {
        id: "steam",
        name: "Steam",
        element: Element.Water,
        modifiers: { damageMultiplier: 1, startupMultiplier: 1.1 },
        status: ["Blind"],
        special: { kind: "AoE", params: { radius: 2.5, duration: 2 } },
        notes: "Fog cloud that obscures vision and applies blind.",
    },
    {
        id: "blood",
        name: "Blood",
        element: Element.Water,
        modifiers: { damageMultiplier: 0.8 },
        status: ["Lifesteal"],
        special: { kind: "HealOnHit", params: { percentHeal: 0.08 } },
        notes: "Life-steal style mechanic; fits dark/hemomancy themes.",
    },
    {
        id: "bubble",
        name: "Bubble",
        element: Element.Water,
        modifiers: { damageMultiplier: 0.8, speedMultiplier: 0.8 },
        status: ["Trap" as StatusEffect],
        special: { kind: "Trap", params: { trapDuration: 1.5 } },
        notes: "Projectiles that trap or stun on pop.",
    },
    {
        id: "liquid",
        name: "NonOilLiquid",
        element: Element.Water,
        modifiers: { damageMultiplier: 0.9 },
        status: ["Slip"],
        notes: "Applies slippery debuff; good synergy with lightning.",
    },

    // --- ICE ---
    {
        id: "icicle",
        name: "Icicle",
        element: Element.Ice,
        modifiers: { damageMultiplier: 1.05, startupMultiplier: 1.05 },
        status: ["Slow"],
        notes: "Solid ice which inflicts cold-based slowing effects or lowers physical strength of target.",
    },
    {
        id: "cryonization",
        name: "Cryonization",
        element: Element.Ice,
        modifiers: { damageMultiplier: 1.15, speedMultiplier: 0.8 },
        status: ["Freeze"],
        notes: "Stronger freeze mechanic with bigger startup.",
    },
    {
        id: "snow",
        name: "Snow",
        element: Element.Ice,
        modifiers: { damageMultiplier: 0.9 },
        status: ["Blind"],
        special: { kind: "AoE", params: { radius: 3, slowPercent: 0.2 } },
        notes: "Area debuff that reduces visibility and movement.",
    },

    // --- LIGHTNING ---
    {
        id: "electricity",
        name: "Electricity",
        element: Element.Lightning,
        modifiers: { speedMultiplier: 1.35, damageMultiplier: 0.9 },
        special: { kind: "Chain", params: { jumps: 3, decay: 0.75 } },
        notes: "Fast attacks that chain to nearby targets.",
    },
    {
        id: "laser",
        name: "Laser Radiation",
        element: Element.Lightning,
        modifiers: { damageMultiplier: 1.1, costMultiplier: 1.2 },
        special: { kind: "Pierce", params: { pierceCount: 2 } },
        notes: "Piercing beam-like behavior.",
    },
    {
        id: "nerve",
        name: "Nerve Signals / Senses",
        element: Element.Lightning,
        modifiers: { damageMultiplier: 0.95, speedMultiplier: 1.2 },
        status: ["Stun"],
        notes: "Paralysis / stun on hit; high utility.",
    },
    {
        id: "magnetism",
        name: "Magnetism",
        element: Element.Lightning,
        modifiers: { rangeMultiplier: 1.05 },
        special: { kind: "Pull", params: { pullStrength: 1.5 } },
        notes: "Attracts metal objects or enemies; good synergies with Metal.",
    },

    // --- AIR ---
    {
        id: "wind",
        name: "Wind",
        element: Element.Air,
        modifiers: { rangeMultiplier: 1.2, damageMultiplier: 0.9 },
        notes: "Longer range, lower damage; good for kiting.",
    },
    {
        id: "pressure",
        name: "Pressure",
        element: Element.Air,
        modifiers: { damageMultiplier: 1.05 },
        special: { kind: "Push", params: { force: 1.2 } },
        notes: "Knockback style attacks.",
    },
    {
        id: "sound",
        name: "Sound",
        element: Element.Air,
        modifiers: { speedMultiplier: 1.25, damageMultiplier: 0.85 },
        status: ["Silence"],
        notes: "Interrupts/channel breakers; utility-focused.",
    },
    {
        id: "shockwave",
        name: "Shockwave",
        element: Element.Air,
        modifiers: { damageMultiplier: 1.1 },
        special: { kind: "AoE", params: { radius: 2.5 } },
        notes: "Medium-power AoE push.",
    },

    // --- EARTH ---
    {
        id: "rock",
        name: "Rock",
        element: Element.Earth,
        modifiers: { damageMultiplier: 1.3, speedMultiplier: 0.8 },
        notes: "Slow, heavy hits with high damage.",
    },
    {
        id: "sand",
        name: "Sand",
        element: Element.Earth,
        modifiers: { damageMultiplier: 0.9 },
        status: ["Blind"],
        notes: "Reduces accuracy / blinds.",
    },
    {
        id: "mud",
        name: "Mud / Clay",
        element: Element.Earth,
        modifiers: { damageMultiplier: 1.0, speedMultiplier: 0.85 },
        status: ["Snare", "Slow"],
        notes: "Immobilizing, sticky terrain effects.",
    },

    // --- METAL ---
    {
        id: "metal",
        name: "Metal",
        element: Element.Metal,
        modifiers: { damageMultiplier: 1.2 },
        status: ["ArmorShred"],
        notes: "Shreds armor; strong vs armored targets.",
    },
    {
        id: "quicksilver",
        name: "Quicksilver",
        element: Element.Metal,
        modifiers: { speedMultiplier: 1.4, damageMultiplier: 0.9 },
        status: ["Poison"],
        notes: "Very fast liquid metal behavior; thematic poison/mercury.",
    },

    // --- CHEMICAL ---
    {
        id: "toxic",
        name: "Toxic",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 0.95 },
        status: ["Poison"],
        notes: "Standard poison over time.",
    },
    {
        id: "acid",
        name: "Acid",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 1.25 },
        status: ["ArmorShred"],
        notes: "Melts armor and does high damage to health pools.",
    },
    {
        id: "gas",
        name: "Gas",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 0.8 },
        status: ["Confuse"],
        special: { kind: "AoE", params: { radius: 3 } },
        notes: "AoE confusion/CC with lingering cloud.",
    },
    {
        id: "explosive",
        name: "Explosive",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 1.5, costMultiplier: 1.25 },
        special: { kind: "AoE", params: { radius: 2.2 } },
        notes: "High burst with knockback.",
    },
    {
        id: "oil",
        name: "Oil",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 0.9, speedMultiplier: 0.9 },
        special: { kind: "ExplodeOnDeath", params: { igniteMultiplier: 1.4 } },
        notes: "Synergizes with fire; makes targets more flammable.",
    },
    {
        id: "cyanide",
        name: "Cyanide",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 1.15 },
        status: ["Poison"],
        notes: "Strong DoT that can reduce max HP briefly (design choice).",
    },
    {
        id: "plastic",
        name: "Plastic",
        element: Element.Chemical,
        modifiers: { speedMultiplier: 1.05 },
        special: { kind: "Split", params: { pieces: 3 } },
        notes: "Flexible hitboxes and shattering behavior.",
    },
    {
        id: "ink",
        name: "Ink",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 0.8 },
        status: ["Blind"],
        notes: "Blinds targets and provides utility for stealth/vision denial.",
    },
    {
        id: "rubber",
        name: "Rubber",
        element: Element.Chemical,
        modifiers: { speedMultiplier: 1.05 },
        special: { kind: "Bounce", params: { bounces: 2 } } as any,
        notes: "Bouncy projectiles; playful mechanics.",
    },
    {
        id: "soap",
        name: "Soap",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 0.75 },
        status: ["Slip"],
        notes: "Causes slipping which can reduce defense/evasion temporarily.",
    },
    {
        id: "unununium",
        name: "Unununium",
        element: Element.Chemical,
        modifiers: { damageMultiplier: 1.1 },
        status: ["Irradiate" as StatusEffect],
        notes: "Exotic radioactive-like chemical causing weird long-term effects.",
    },

    // --- RAY ---
    {
        id: "energy",
        name: "Energy",
        element: Element.Ray,
        modifiers: { damageMultiplier: 1.2, costMultiplier: 1.15 },
        special: { kind: "Pierce", params: { pierceCount: 3 } },
        notes: "Pure energy beams: high cost/power, often piercing.",
    },
    {
    id: "spell",
    name: "Spell",
    element: Element.Ray,
    modifiers: {
        damageMultiplier: 1.0,
        costMultiplier: 1.0,
    },
    notes: "Power defined by conditions, contracts, and precision (Urahara, Kurapika, Nobara).",
    },
    {
        id: "heal",
        name: "Heal",
        element: Element.Ray,
        modifiers: { damageMultiplier: 0 },
        special: { kind: "HealOnHit", params: { percentHeal: 0.15 } },
        notes: "Heals instead of dealing damage.",
    },
    {
        id: "light",
        name: "Light",
        element: Element.Ray,
        modifiers: { speedMultiplier: 1.4 },
        status: ["Blind"],
        notes: "High-speed attacks that can blind.",
    },
    {
        id: "armor_haki",
        name: "Armor Haki / Susano",
        element: Element.Ray,
        modifiers: { damageMultiplier: 0.95 },
        special: { kind: "ArmorIgnore", params: { percentIgnore: 0.3 } },
        notes: "Reduces/ignores target defenses.",
    },
    {
        id: "slime",
        name: "Slime",
        element: Element.Ray,
        modifiers: {
            damageMultiplier: 1.0,
            costMultiplier: 1.1,
        },
        status: ["Slow"],
        special: {
            kind: "Trap",
            params: {
                absorbDamage: 0.25,
                retaliateOnHit: true,
                shapeAdaptive: true,
            },
        },
        notes: "Semi-liquid energy shell. Absorbs force, clings to targets, and reshapes itself under pressure.",
    },
    {
        id: "body",
        name: "Body",
        element: Element.Ray,
        modifiers: {
            damageMultiplier: 1.2,
            costMultiplier: 1.0,
        },
        special: {
            kind: "Trap",
            params: {
                limbProjection: true,
                massScaling: true,
                selfDamageResistance: 0.5,
            },
        },
        notes: "Physical self-modification. Grows, splits, manifests limbs, and dominates space through presence.",
    },
    // {
    //     id: "soulcast",
    //     name: "Soulcast",
    //     element: Element.Ray,
    //     notes: "Can give one or various elemental effects to the attack in question",
    // },

    // --- SPACE ---
    {
        id: "gravity",
        name: "Gravity / Adhesion",
        element: Element.Space,
        modifiers: { damageMultiplier: 1.0 },
        special: { kind: "Pull", params: { pullStrength: 2.0 } },
        notes: "Strong pull/gravity effects; can crush or pin.",
    },
    {
        id: "anti_energy",
        name: "Anti-energy / Steal Energy",
        element: Element.Space,
        modifiers: { damageMultiplier: 0.9 },
        special: { kind: "StealResource", params: { amount: 10 } },
        status: ["EnergyDrain"],
        notes: "Removes enemy resources/energy on hit.",
    },
    {
        id: "rot",
        name: "Rot",
        element: Element.Space,
        modifiers: { damageMultiplier: 1.15 },
        status: ["Poison"],
        notes: "Corrosive DoT focused on HP erosion.",
    },
    {
        id: "anti_matter",
        name: "Anti-matter",
        element: Element.Space,
        modifiers: { damageMultiplier: 2.0, costMultiplier: 2.5 },
        special: { kind: "AoE", params: { radius: 3.5 } },
        notes: "Extremely powerful single-use style effect.",
    },
    {
        id: "friction",
        name: "Friction",
        element: Element.Space,
        modifiers: { damageMultiplier: 0.95 },
        status: ["Slow"],
        notes: "Slows via friction/drag; chip damage.",
    },
    {
        id: "teleport",
        name: "Teleport",
        element: Element.Space,
        modifiers: { damageMultiplier: 0.9, speedMultiplier: 1.2 },
        special: { kind: "Teleport", params: { range: 8 } },
        notes: "Movement/position utility rather than raw damage.",
    },
    {
        id: "time",
        name: "Time",
        element: Element.Space,
        modifiers: { rechargeMultiplier: 0.8, startupMultiplier: 1.2 },
        special: { kind: "TimeWarp", params: { slowFactor: 0.5, duration: 2 } },
        notes: "Manipulates cooldowns and target animation speeds.",
    },
    {
        id: "force",
        name: "Force",
        element: Element.Space,
        modifiers: { damageMultiplier: 1.0 },
        special: { kind: "Push", params: { force: 2 } },
        notes: "Strong knockback/push mechanics.",
    },
    {
        id: "atomic",
        name: "Atomic",
        element: Element.Space,
        modifiers: { damageMultiplier: 1.4 },
        status: ["Irradiate" as StatusEffect],
        special: { kind: "Chain", params: { jumps: 2, decay: 0.85 } },
        notes: "Radiation/chain reaction type effects.",
    },
];

export default SUB_ELEMENT_ATTACKS;

