/// <reference types="jest" />

import { generateAttacks } from "./generate-attacks";

describe("generateAttacks", () => {
  it("should assign elements to attacks and return all combinations", () => {
    const result = generateAttacks();

    expect(result.length).toBe(6); // 3 elements x 2 attacks
    for (const attack of result) {
      expect(attack.element).toBeDefined();
      expect(["wood", "flames", "water"]).toContain(attack.element?.id);
    }
  });
});