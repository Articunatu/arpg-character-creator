import type { Element } from "./element";
import type { StatusEffect } from "./statusEffect";
import type { SpecialKind } from "./specialKind";
import type { SpecialBehavior } from "./specialBehavior";
import type { ElementModifiers } from "./elementModifiers";

export interface Attack {
    name: string;
    speed: number;
    damage: number;
    cost: number;
    recharge: number;
    startup: number;
    range: number;
    hitbox: number[];
    knockback: number;
}