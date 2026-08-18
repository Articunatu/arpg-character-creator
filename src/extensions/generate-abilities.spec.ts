import { describe, expect, it } from "vitest";
import type { Character } from "../models/character";
import { generateAbilities } from "./generate-abilities";

describe("generateAbilities", () => {
  it("keeps the full affinity move list when only one affinity is selected", () => {
    const player: Character = {
      id: "test-player",
      name: "Test Player",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: [],
      affinities: ["Creation"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "",
      summons: [],
      subElements: ["flames"],
      transformation: null,
    };

    const abilities = generateAbilities(player);

    expect(abilities.length).toBe(18);
    expect(abilities.some(ability => ability.name === "Flames Bomb / Ball")).toBe(true);
    expect(abilities.some(ability => ability.name === "Flames Creature")).toBe(true);
  });

  it("does not allow infusion attacks when no fight styles are selected", () => {
    const player: Character = {
      id: "test-player",
      name: "Test Player",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: [],
      affinities: ["Infusion"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "",
      summons: [],
      subElements: ["flames"],
      transformation: null,
    };

    expect(generateAbilities(player)).toEqual([]);
  });

  it("allows infusion attacks only when the chosen fight style matches the move", () => {
    const player: Character = {
      id: "test-player",
      name: "Test Player",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: [],
      affinities: ["Infusion"],
      fightStyles: ["Punch"],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "",
      summons: [],
      subElements: ["flames"],
      transformation: null,
    };

    const abilities = generateAbilities(player);

    expect(abilities.some(ability => ability.name === "Flames Punch")).toBe(true);
  });

  it("keeps Creation shapes available even when multiple affinities are selected", () => {
    const player: Character = {
      id: "test-player",
      name: "Test Player",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: ["fire", "water"],
      affinities: ["Creation", "Control"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "",
      summons: [],
      subElements: ["flames"],
      transformation: null,
    };

    const abilities = generateAbilities(player);
    const creationAbilities = abilities.filter(ability => ability.name.startsWith("Flames "));

    expect(creationAbilities.length).toBeGreaterThan(10);
    expect(creationAbilities.some(ability => ability.name === "Flames Bomb / Ball")).toBe(true);
    expect(creationAbilities.some(ability => ability.name === "Flames Beam")).toBe(true);
  });
});
