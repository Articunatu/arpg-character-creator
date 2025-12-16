
export type StatusEffect =
    | "Burn"
    | "Poison"
    | "Slow"
    | "Freeze"
    | "Stun"
    | "Snare"
    | "Blind"
    | "Bleed"
    | "ArmorShred"
    | "Lifesteal"
    | "Confuse"
    | "Irradiate"
    | "Slip"
    | "Silence"
    | "TrueDamage"
    | "EnergyDrain"
    | "Knockback";

export type SpecialKind =
    | "Chain"
    | "AoE"
    | "Pierce"
    | "Pull"
    | "Push"
    | "Trap"
    | "HealOnHit"
    | "ExplodeOnDeath"
    | "Teleport"
    | "TimeWarp"
    | "StealResource"
    | "SpawnMinion"
    | "Split"
    | "ArmorIgnore";

export interface SpecialBehavior {
    kind: SpecialKind;
    // params are intentionally loose for flexibility (game code should validate types)
    params?: Record<string, number | string | boolean>;
}