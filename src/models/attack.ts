import type { Affinity } from "./affinity";
import type { SubElement } from "./sub-element";
import type { Weapon } from "./weapon";

export interface Attack {
    name: string;
    speed: number;
    //velocity: number;
    //acceleration: number;
    damage: number;
    cost: number;
    recharge: number;
    startup: number;
    range: number;
    hitbox: number[];
    knockback: number;
    lasting: number;
    weapon?: Weapon;
    isMovement: boolean;
    isContact: boolean;
    hasTarget: boolean;
    statUsage?: StatUsage[];
    affinity?: Affinity;
    element?: SubElement;
    isAimable?: boolean | null;
}

export type AttackStat =
    | "health"
    | "strength"
    | "toughness"
    | "magic"
    | "composition"
    | "agility"

export interface StatUsage {
    stat: AttackStat;
    modifier: number;
}
