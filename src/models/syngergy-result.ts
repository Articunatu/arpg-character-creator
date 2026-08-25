import type { StatusEffect } from "./status-effect";
import type { SpecialBehavior } from "./special-behavior";

export interface SynergyResult {
    name: string;
    damageMultiplier?: number;
    status?: StatusEffect[];
    special?: SpecialBehavior;
}