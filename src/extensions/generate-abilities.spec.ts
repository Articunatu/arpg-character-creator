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

  it("keeps the specialized-pair value when more affinities are selected and later branches would overlap", () => {
    const flames = { id: "flames", name: "Flames", element: "Fire", damageType: "thermal", modifiers: {}, status: ["Burn"], balanceModifier: 0 };
    const water = { id: "water", name: "Water", element: "Water", damageType: "force", modifiers: {}, balanceModifier: 0 };

    const player: Character = {
      id: "test-player",
      name: "Test Player",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: ["Fire", "Water"],
      affinities: ["Creation", "Control", "Summon"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "Creation",
      summons: [],
      subElements: [flames, water],
      transformation: null,
      elementAffinities: new Map<SubElement | string, "Creation" | "Control" | "Summon">([
        [flames, "Creation"],
        [water, "Control"],
      ]),
    };

    generateAbilities(player);

    expect(flames.balanceModifier).toBe(20);
    expect(water.balanceModifier).toBe(13);
  });

  it("uses the mapped element affinity pair when assigning balance modifiers", () => {
    const flames = { id: "flames", name: "Flames", element: "Fire", damageType: "thermal", modifiers: {}, status: ["Burn"], balanceModifier: 0 };
    const water = { id: "water", name: "Water", element: "Water", damageType: "force", modifiers: {}, balanceModifier: 0 };

    const player: Character = {
      id: "test-player",
      name: "Test Player",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: ["Fire", "Water"],
      affinities: ["Creation", "Control"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "Creation",
      summons: [],
      subElements: [flames, water],
      transformation: null,
      elementAffinities: new Map<SubElement | string, "Creation" | "Control">([
        [flames, "Creation"],
        [water, "Control"],
      ]),
    };

    generateAbilities(player);

    expect(flames.balanceModifier).toBe(33);
    expect(water.balanceModifier).toBe(16);
  });

  it("applies different specialization tiers for affinity-led and sub-element-led mixed cases", () => {
    const flames = { id: "flames", name: "Flames", element: "Fire", damageType: "thermal", modifiers: {}, status: ["Burn"], balanceModifier: 0 };
    const water = { id: "water", name: "Water", element: "Water", damageType: "force", modifiers: {}, balanceModifier: 0 };
    const storm = { id: "storm", name: "Storm", element: "Air", damageType: "energy", modifiers: {}, balanceModifier: 0 };

    const affinitySpecializedPlayer: Character = {
      id: "affinity-specialized",
      name: "Affinity Specialized",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: ["Fire", "Water"],
      affinities: ["Creation", "Control", "Infusion"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "Creation",
      summons: [],
      subElements: [flames, water],
      transformation: null,
      elementAffinities: new Map<SubElement | string, "Creation" | "Control" | "Infusion">([
        [flames, "Creation"],
        [water, "Control"],
      ]),
    };

    const subElementSpecializedPlayer: Character = {
      id: "sub-element-specialized",
      name: "Sub-element Specialized",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: ["Fire", "Water"],
      affinities: ["Creation", "Control", "Infusion"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "water",
      summons: [],
      subElements: [flames, water],
      transformation: null,
      elementAffinities: new Map<SubElement | string, "Creation" | "Control" | "Infusion">([
        [flames, "Creation"],
        [water, "Control"],
      ]),
    };

    const threeElementPlayer: Character = {
      id: "three-element-affinity",
      name: "Three-element affinity",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: ["Fire", "Water", "Air"],
      affinities: ["Creation", "Control"],
      fightStyles: [],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "Creation",
      summons: [],
      subElements: [flames, water, storm],
      transformation: null,
      elementAffinities: new Map<SubElement | string, "Creation" | "Control">([
        [flames, "Creation"],
        [water, "Control"],
        [storm, "Creation"],
      ]),
    };

    generateAbilities(affinitySpecializedPlayer);
    expect(flames.balanceModifier).toBe(20);
    expect(water.balanceModifier).toBe(13);

    generateAbilities(subElementSpecializedPlayer);
    expect(water.balanceModifier).toBe(25);
    expect(flames.balanceModifier).toBe(13);

    generateAbilities(threeElementPlayer);
    expect(storm.balanceModifier).toBe(20);
    expect(water.balanceModifier).toBe(13);
  });
});
