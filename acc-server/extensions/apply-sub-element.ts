import { Attack } from "../models/attack";
import { SubElement } from "../models/elements";

// Utility that applies a sub-element to an attack and returns a new attack instance
export function applySubElement(attack: Attack, sub: SubElement): Attack {
    const m = sub.modifiers ?? {};

    const safe = <T>(v: T | undefined, fallback: T) => (v === undefined ? fallback : v);

    const damage = attack.damage * safe(m.damageMultiplier, 1);
    const speed = attack.speed * safe(m.speedMultiplier, 1);
    const cost = attack.cost * safe(m.costMultiplier, 1);
    const range = attack.range * safe(m.rangeMultiplier, 1);
    const startup = attack.startup * safe(m.startupMultiplier, 1);
    const recharge = attack.recharge * safe(m.rechargeMultiplier, 1);
    const hitbox = attack.hitbox.map(v => v * safe(m.hitboxMultiplier, 1));

    return {
        ...attack,
        damage,
        speed,
        cost,
        range,
        startup,
        recharge,
        hitbox,
    };
}