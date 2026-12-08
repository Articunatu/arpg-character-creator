import assert from "node:assert/strict";
import { test } from "node:test";
import { ATTACK_INPUTS, type AttackInput } from "../src/components/attack-selection";
import { generateAbilities } from "../src/extensions/generate-abilities";
import type { Character } from "../src/models/character";

const baseline: Character = {
    id: "controller-example",
    name: "",
    health: 3,
    strength: 3,
    toughness: 3,
    magic: 3,
    composition: 3,
    agility: 3,
    elements: [],
    affinities: [],
    fightStyles: [],
    learnableAttacks: [],
    possibleSpecialities: [],
    associatedEquipment: undefined,
    specialization: "",
    summons: [],
    subElements: [],
    transformation: null,
};

// Controller Sets!C6:E12. The workbook's Fire maps to the Flames sub-element,
// and Wood Steering and Wood Pillars are named Wood Steer and Wood Pillar in the app.
const ace: Character = {
    ...baseline,
    name: "Ace",
    elements: ["Fire"],
    subElements: ["flames"],
    affinities: ["Creation", "Infusion"],
    affinityLevels: { Creation: 2, Infusion: 1 },
};
const aceMoves = {
    RT: "Flames Punch",
    LT: "Flames Kick",
    LB: "Flames Beam",
    "LT+RB": "Flames Storm",
} satisfies Partial<Record<AttackInput, string>>;

const hashirama: Character = {
    ...baseline,
    name: "Hashirama",
    elements: ["Grass"],
    subElements: ["wood"],
    affinities: ["Creation", "Control"],
    affinityLevels: { Creation: 2, Control: 1 },
};
const hashiramaMoves = {
    RT: "Wood Pillar",
    LT: "Wood Steer",
    LB: "Wood Wall",
} satisfies Partial<Record<AttackInput, string>>;

function eligibleNames(character: Character): Set<string> {
    return new Set(generateAbilities(character).map(ability => ability.name));
}

for (const { character, moves } of [
    { character: ace, moves: aceMoves },
    { character: hashirama, moves: hashiramaMoves },
]) {
    test(`${character.name}'s example attacks are eligible for the listed inputs`, () => {
        const eligible = eligibleNames(character);
        for (const [input, name] of Object.entries(moves)) {
            assert.ok(ATTACK_INPUTS.includes(input as AttackInput), `Missing controller slot ${input}`);
            assert.ok(eligible.has(name), `${name} should be available for ${input}`);
        }
    });
}

test("Ace loses Fire shapes below Creation 2 and keeps Infusion attacks", () => {
    const eligible = eligibleNames({ ...ace, affinityLevels: { Creation: 1, Infusion: 1 } });
    assert.ok(!eligible.has(aceMoves.LB));
    assert.ok(!eligible.has(aceMoves["LT+RB"]));
    assert.ok(eligible.has(aceMoves.RT));
    assert.ok(eligible.has(aceMoves.LT));
});

test("Ace loses Fire attacks when Fire is removed, even with a stale Flames selection", () => {
    const eligible = eligibleNames({ ...ace, elements: [] });
    for (const name of Object.values(aceMoves)) assert.ok(!eligible.has(name));
});

test("Hashirama loses steering without Control and keeps Creation shapes", () => {
    const eligible = eligibleNames({ ...hashirama, affinities: ["Creation"] });
    assert.ok(!eligible.has(hashiramaMoves.LT));
    assert.ok(eligible.has(hashiramaMoves.RT));
    assert.ok(eligible.has(hashiramaMoves.LB));
});

test("Hashirama loses Wood shapes below Creation 2 and keeps steering", () => {
    const eligible = eligibleNames({ ...hashirama, affinityLevels: { Creation: 1, Control: 1 } });
    assert.ok(!eligible.has(hashiramaMoves.RT));
    assert.ok(!eligible.has(hashiramaMoves.LB));
    assert.ok(eligible.has(hashiramaMoves.LT));
});


test("Animal transformation grants the specialized bird's physical moves without an element", () => {
    const character: Character = {
        ...baseline,
        summons: ["Eagle", "Wolf"],
        specialization: "Eagle",
        transformation: "Animal",
    };
    const attacks = generateAbilities(character);
    assert.deepEqual(new Set(attacks.map(attack => attack.name)), new Set(["Wing", "Beak", "Claw"]));
    assert.ok(attacks.every(attack => attack.damageType === "force"));
    assert.deepEqual([...eligibleNames({ ...character, specialization: "Wolf" })], ["Fang"]);
    assert.equal(eligibleNames({ ...character, transformation: "Aura" }).size, 0);
    assert.equal(eligibleNames({ ...character, summons: ["Wolf"] }).size, 0);
});
