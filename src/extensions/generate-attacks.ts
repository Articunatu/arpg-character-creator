import type { Attack } from "../models/attack";
import type { SubElement } from "../models/sub-element";

const BASE_ATTACKS: Pick<Attack, "name" | "speed" | "damage" | "cost" | "recharge" | "startup" | "range" | "hitbox" | "knockback" | "lasting" | "isMovement" | "isContact" | "hasTarget">[] = [
    {
        name: "Slash",
        speed: 1,
        damage: 10,
        cost: 2,
        recharge: 1,
        startup: 0.5,
        range: 2,
        hitbox: [1, 2],
        knockback: 0.5,
        lasting: 0,
        isMovement: false,
        isContact: true,
        hasTarget: true,
    },
    {
        name: "Stab",
        speed: 1.2,
        damage: 8,
        cost: 1.5,
        recharge: 1.2,
        startup: 0.3,
        range: 1.5,
        hitbox: [1],
        knockback: 0.3,
        lasting: 0,
        isMovement: false,
        isContact: true,
        hasTarget: true,
    },
];

export function generateAttacks(elements: SubElement[] = [
    { id: "wood", name: "Wood", element: "Grass", modifiers: {}, damageType: "force" },
    { id: "flames", name: "Flames", element: "Fire", modifiers: {}, damageType: "thermal" },
    { id: "water", name: "Water", element: "Water", modifiers: {}, damageType: "force" },
]): Attack[] {
    return elements.flatMap((element) =>
        BASE_ATTACKS.map((attack) => ({
            ...attack,
            element,
        }))
    );
}