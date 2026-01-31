import { StatusEffect } from "./status-effect";
import { SpecialBehavior } from "./special-behavior";

export interface SynergyResult {
    name: string;
    damageMultiplier?: number;
    status?: StatusEffect[];
    special?: SpecialBehavior;
}