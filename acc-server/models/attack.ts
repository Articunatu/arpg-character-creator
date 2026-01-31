import { SubElement } from "./elements.ts";
import { Weapon } from "./weapon.ts";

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
    affinity?: string;
    element?: SubElement;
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