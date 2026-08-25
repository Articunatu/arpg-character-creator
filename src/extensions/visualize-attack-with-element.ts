import type { Attack } from "../models/attack";
import type { SubElement } from "../models/sub-element";

export function visualizeAttackWithElement(base: Attack, sub: SubElement): string {
        const mods = sub.modifiers || {};

        const appliedKnockback = (() => {
                const mult = mods.knockbackMultiplier ?? 1;
                if (Array.isArray(mult)) {
                return mult.map(m => (base.knockback ?? 0) * m);
                }
                return (base.knockback ?? 0) * mult;
        })();

        const applied = {
                damage: base.damage * (mods.damageMultiplier ?? 1),
                cost: base.cost * (mods.costMultiplier ?? 1),
                range: base.range * (mods.rangeMultiplier ?? 1),
                speed: base.speed * (mods.speedMultiplier ?? 1),
                startup: base.startup * (mods.startupMultiplier ?? 1),
                recharge: base.recharge * (mods.rechargeMultiplier ?? 1),
                hitbox: base.hitbox.map(h => h * (mods.hitboxMultiplier ?? 1)),
                knockback: appliedKnockback,
        };

        return `Attack Visualization (with ${sub.name})
        ` +
                `Damage: ${applied.damage.toFixed(2)}
        ` +
                `Range: ${applied.range.toFixed(2)}
        ` +
                `Speed: ${applied.speed.toFixed(2)}
        ` +
                `Startup: ${applied.startup.toFixed(2)}
        ` +
                `Recharge: ${applied.recharge.toFixed(2)}
        ` +
                `Cost: ${applied.cost.toFixed(2)}
        ` +
                `Knockback: ${Array.isArray(applied.knockback) ? applied.knockback.map(n => n.toFixed(2)).join(', ') : (applied.knockback as number).toFixed(2)}`;
}