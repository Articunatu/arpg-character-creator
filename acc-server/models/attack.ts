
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
    lasting: number;
    weapon?: Weapon;
    isMovement: boolean;
    isContact: boolean;
    hasTarget: boolean;
}

export interface Weapon {
    name: string;
    speed: number;
    damage: number
    range: number;
}
