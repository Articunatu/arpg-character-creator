import { describe, expect, it } from "vitest";
import { generateAttacks } from "./generate-attacks";

describe("generateAttacks", () => {
  it("should assign elements to attacks and return all combinations", () => {
    const elements = arrangeElements();
    const attacks = arrangeAttacks();

    const result = generateAttacks(elements as any);

    expect(result.length).toBe(6); // 3 elements x 2 attacks
    for (const attack of result) {
      expect(attack.element).toBeDefined();
      expect(["wood", "flames", "water"]).toContain(attack.element?.id);
    }

    expect(attacks.length).toBe(2);
  });
});

const arrangeAttacks = () => {
  return [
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
      }
    ];
}

const arrangeElements = () => {
  return [
      {
        id: "wood",
        name: "Wood",
        element: "Grass",
        modifiers: { rangeMultiplier: 1.15, speedMultiplier: 0.9, damageMultiplier: 1.05 },
        status: ["Bleed"],
        notes: "Projectiles or thorn-type hits with slightly increased range, slower speed, and small bleed.",
      },
      {
        id: "flames",
        name: "Flames",
        element: "Fire",
        modifiers: { damageMultiplier: 1.05, startupMultiplier: 0.95 },
        status: ["Burn"],
        notes: "Standard fire: small DoT and slightly faster activation.",
      },
      {
        id: "water",
        name: "Water",
        element: "Water",
        modifiers: { damageMultiplier: 0.8, rangeMultiplier: 1.05 },
        notes: "Balanced; can push targets or create flow effects.",
      }
    ];
}