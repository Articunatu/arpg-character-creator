import { describe, expect, it } from "vitest";
import type { Character } from "../models/character";
import type { SubElement } from "../models/sub-element";
import { generateAbilities, getAttackAccessCountForSubElement } from "./generate-abilities";

describe("generateAbilities", () => {
  it("caps the available moves to the actual balance share when only one affinity is selected", () => {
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

    expect(abilities.length).toBe(11);
    expect(abilities.some(ability => ability.name === "Flames Bomb / Ball")).toBe(true);
    expect(abilities.some(ability => ability.name === "Flames Beam")).toBe(true);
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

  it("retains the affinity and sub-element metadata needed for grouping and counting", () => {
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
    const flameAbility = abilities.find(ability => ability.name === "Flames Bomb / Ball");

    expect(flameAbility).toBeDefined();
    expect(flameAbility?.affinity).toBe("Creation");
    expect(flameAbility?.subElement.id).toBe("flames");
    expect(flameAbility?.subElement.name).toBe("Flames");
  });

  it("keeps the creation split limited to the actual balance share when multiple affinities are selected", () => {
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
      specialization: "",
      summons: [],
      subElements: ["flames"],
      transformation: null,
    };

    const abilities = generateAbilities(player);
    const creationAbilities = abilities.filter(ability => ability.name.startsWith("Flames "));

    expect(creationAbilities.length).toBe(15);
    expect(creationAbilities.some(ability => ability.name === "Flames Bomb / Ball")).toBe(true);
    expect(creationAbilities.some(ability => ability.name === "Flames Beam")).toBe(true);
  });

  it("uses the real balance modifier to cap attack access for a sub-element affinity combo", () => {
    const flameAffinityCombo = { balanceModifier: 33 };
    const weakAffinityCombo = { balanceModifier: 13 };

    expect(getAttackAccessCountForSubElement(flameAffinityCombo, 18)).toBe(6);
    expect(getAttackAccessCountForSubElement(weakAffinityCombo, 18)).toBe(3);
  });

  it("uses the modifier for the specific sub-element and affinity pair", () => {
    const sub = {
      balanceModifier: 33,
      balanceModifiers: { Creation: 33, Control: 16 } as const,
    };

    expect(getAttackAccessCountForSubElement(sub, 18, "Creation")).toBe(6);
    expect(getAttackAccessCountForSubElement(sub, 4, "Control")).toBe(1);
  });

  it("applies infusion balance after filtering to the selected fight style", () => {
    const player: Character = {
      id: "late-infusion",
      name: "Late Infusion",
      health: 0,
      strength: 0,
      toughness: 0,
      magic: 0,
      composition: 0,
      agility: 0,
      elements: [],
      affinities: ["Infusion"],
      fightStyles: ["Spear"],
      learnableAttacks: [],
      possibleSpecialities: [],
      associatedEquipment: undefined,
      specialization: "",
      summons: [],
      subElements: ["flames"],
      transformation: null,
    };

    expect(generateAbilities(player).some(ability => ability.name === "Flames Spear")).toBe(true);
  });

  it("keeps the specialized-pair value when more affinities are selected and later branches would overlap", () => {
    const flames: SubElement = { id: "flames", name: "Flames", element: "Fire", damageType: "thermal", modifiers: {}, status: ["Burn"], balanceModifier: 0 };
    const water: SubElement = { id: "water", name: "Water", element: "Water", damageType: "force", modifiers: {}, balanceModifier: 0 };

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
    const flames: SubElement = { id: "flames", name: "Flames", element: "Fire", damageType: "thermal", modifiers: {}, status: ["Burn"], balanceModifier: 0 };
    const water: SubElement = { id: "water", name: "Water", element: "Water", damageType: "force", modifiers: {}, balanceModifier: 0 };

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
    const flames: SubElement = { id: "flames", name: "Flames", element: "Fire", damageType: "thermal", modifiers: {}, status: ["Burn"], balanceModifier: 0 };
    const water: SubElement = { id: "water", name: "Water", element: "Water", damageType: "force", modifiers: {}, balanceModifier: 0 };
    const storm: SubElement = { id: "storm", name: "Storm", element: "Air", damageType: "energy", modifiers: {}, balanceModifier: 0 };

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

  it("applies an affinity specialization when no sub-element affinity map exists", () => {
    const player: Character = {
      id: "unmapped-affinity-specialization",
      name: "Unmapped Affinity Specialization",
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
      subElements: ["flames", "water"],
      transformation: null,
    };

    const abilities = generateAbilities(player);
    expect(abilities.filter(ability => ability.affinity === "Creation").length).toBeGreaterThan(
      abilities.filter(ability => ability.affinity === "Control").length
    );
  });
});
