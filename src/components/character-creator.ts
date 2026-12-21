import type { CharacterSheetData } from "./character-sheet";
import { createElementSelection } from "./element-selection";
import { createSubElementSelection } from "./sub-element-selection";
import { createAffinitySelection } from "./affinity-selection";
import { createFightStyleSelection } from "./fight-style-selection";
import { createSummonSelection } from "./summon-selection";
import { createClassSelection, getClassValidationError } from "./class-selection";
import { createTransformationSelection, getAvailableTransformations } from "./transformation-selection";
import { ATTACK_INPUTS, createAttackSelection, type AttackBindings } from "./attack-selection";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import type { Element } from "../models/elements";
import { summonContractLimit, type Affinity, type AffinityLevel } from "../models/affinity";
import type { FightStyle } from "../models/fight-style";
import type { Summon } from "../models/summon";
import type { Transformation } from "../models/transformation";
import type { ClassInput } from "../models/class-input";
import type { Character } from "../models/character";
import { generateAbilities, type Ability } from "../extensions/generate-abilities";
import { h, mount } from "../vanilla/dom";

export function createCharacterCreator(onViewSheet: (data: CharacterSheetData) => void): HTMLElement {
    // --- State ---
    let selectedElements: Element[] = [];
    let selectedSubElements: string[] = [];
    let selectedAffinities: Affinity[] = [];
    let affinityLevels: Partial<Record<Affinity, AffinityLevel>> = {};
    let selectedFightStyles: FightStyle[] = [];
    let selectedSummons: Summon[] = [];
    let selectedSingle = "";
    let selectedTransformation: Transformation | null = null;
    let attackBindings: AttackBindings = {};
    let confirmed = false;
    let classStats: ClassInput = {
        name: "",
        health: 3,
        strength: 3,
        toughness: 3,
        magic: 3,
        composition: 3,
        agility: 3,
    };

    const buildCharacter = (): Character => ({
        id: "char-1",
        name: classStats.name || "New Character",
        health: classStats.health,
        strength: classStats.strength,
        toughness: classStats.toughness,
        magic: classStats.magic,
        composition: classStats.composition,
        agility: classStats.agility,
        elements: selectedElements,
        affinities: selectedAffinities,
        affinityLevels,
        fightStyles: selectedFightStyles,
        learnableAttacks: [],
        possibleSpecialities: [],
        associatedEquipment: undefined,
        specialization: selectedSingle,
        summons: selectedSummons,
        subElements: selectedSubElements,
        transformation: selectedTransformation || null,
    });

    // --- Dynamic containers ---
    const subElementContainer = h("section", { class: "w-full" });
    const summonAffinityId = "summon-affinity";
    const summonSection = h("section", { class: "w-full" });
    const singleContainer = h("section", { class: "w-full" });
    const transformationContainer = h("section", { class: "w-full" });
    const attackContainer = h("section", { class: "w-full" });
    const jsonPre = h("pre");

    // --- Renderers for dynamic sections ---
    const renderSubElement = () => {
        mount(subElementContainer, createSubElementSelection({
            characterElements: selectedElements,
            selectedSubElements,
            onChange: (subs) => {
                selectedSubElements = subs;
                renderSingle();
                renderTransformation();
                renderAttack();
                renderJson();
            },
        }));
    };

    const renderSingle = () => {
        const character = buildCharacter();
        const options = [
            ...(character.subElements ?? []).map(id => {
                const se = SUB_ELEMENTS.find(s => s.id === id);
                return { type: "SubElement", value: se ? se.name : id };
            }),
            ...character.affinities.map(a => ({ type: "Affinity", value: a })),
            ...character.fightStyles.map(f => ({ type: "Fight Style", value: f })),
            ...character.summons.map(s => ({ type: "Summon", value: s.toString() })),
        ];

        if (!options.some(option => option.value === selectedSingle)) selectedSingle = "";

        const labels = options.map(option =>
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "radio",
                    name: "singleSelection",
                    value: option.value,
                    class: "radio radio-primary mr-1",
                    checked: selectedSingle === option.value,
                    onChange: () => {
                        selectedSingle = option.value;
                        renderTransformation();
                        renderAttack();
                        renderJson();
                    },
                }),
                h("span", { class: "text-sm", text: option.value }),
                h("span", { class: "badge badge-outline badge-xs ml-1", text: option.type }),
            )
        );

        singleContainer.replaceChildren(...labels);
    };

    const renderTransformation = () => {
        const character = buildCharacter();
        if (selectedTransformation && (!character.specialization ||
            !getAvailableTransformations(character).includes(selectedTransformation))) {
            selectedTransformation = null;
        }
        if (character.specialization) {
            mount(transformationContainer, createTransformationSelection({
                character,
                value: selectedTransformation,
                onChange: (t) => {
                    selectedTransformation = t;
                    renderAttack();
                    renderJson();
                },
            }));
        } else {
            mount(transformationContainer, null);
        }
    };

    const refreshSelectedAttacks = (abilities: Ability[]) => {
        const byName = new Map(abilities.map(ability => [ability.name, ability]));
        for (const input of ATTACK_INPUTS) {
            const bound = attackBindings[input];
            if (!bound) continue;
            const current = byName.get(bound.name);
            if (current) attackBindings[input] = current;
            else delete attackBindings[input];
        }
    };

    const renderAttack = () => {
        const abilities = generateAbilities(buildCharacter());
        refreshSelectedAttacks(abilities);
        mount(attackContainer, createAttackSelection({
            abilities,
            bindings: attackBindings,
            onChange: (bindings) => {
                attackBindings = bindings;
                renderJson();
            },
        }));
    };

    const buildSheetData = () => {
        const character = buildCharacter();
        const attacks = ATTACK_INPUTS.flatMap(input => {
            const attack = attackBindings[input];
            return attack ? [{
                input,
                name: attack.name,
                damage: attack.stats.damage,
                speed: attack.stats.speed,
                cost: attack.cost,
                damageType: attack.damageType,
                range: attack.stats.range,
                startup: attack.startup,
                cooldown: attack.recharge,
                activeTime: attack.stats.lasting,
                hitbox: attack.stats.hitbox,
                knockback: attack.stats.knockback,
                isMovement: attack.stats.isMovement,
                isContact: attack.stats.isContact,
                hasTarget: attack.stats.hasTarget,
                isAimable: attack.stats.isAimable,
                statUsage: attack.stats.statUsage,
                weapon: attack.stats.weapon,
                status: attack.status,
            }] : [];
        });

        return { ...character, attacks };
    };

    const renderJson = () => {
        viewSheetButton.hidden = !confirmed;
        jsonPre.className = `${!confirmed ? "mockup-code " : ""}bg-base-100 p-2 rounded-md overflow-x-auto border border-base-300 mt-2`;
        jsonPre.textContent = JSON.stringify(
            confirmed ? buildSheetData() : buildCharacter(),
            null,
            2,
        );
    };

    // --- Static sections (created once) ---
    const elementSection = h("section", { class: "w-full" },
        createElementSelection({
            selectedElements,
            onChange: (elements) => {
                selectedElements = elements;
                selectedSubElements = selectedSubElements.filter(id =>
                    SUB_ELEMENTS.some(sub => sub.id === id && elements.includes(sub.element)));
                renderSubElement();
                renderSingle();
                renderTransformation();
                renderAttack();
                renderJson();
            },
        }),
    );

    const affinitySection = h("section", { class: "w-full" },
        createAffinitySelection({
            selectedAffinities,
            summonAffinityId,
            onChange: (affinities, levels) => {
                selectedAffinities = affinities;
                affinityLevels = levels;
                renderSummons();
                renderSingle();
                renderTransformation();
                renderAttack();
                renderJson();
            },
        }),
    );

    const fightStyleSection = h("section", { class: "w-full" },
        createFightStyleSelection({
            selectedFightStyles,
            onChange: (fightStyles) => {
                selectedFightStyles = fightStyles;
                renderSingle();
                renderTransformation();
                renderAttack();
                renderJson();
            },
        }),
    );

    const renderSummons = () => {
        const limit = summonContractLimit(selectedAffinities, affinityLevels);
        selectedSummons = selectedSummons.slice(0, limit);
        mount(summonSection, createSummonSelection({
            selectedSummons,
            limit,
            summonAffinityId,
            affinitySlotsFull: selectedAffinities.length >= 3,
            onChange: (summons) => {
                selectedSummons = summons;
                renderSingle();
                renderTransformation();
                renderAttack();
                renderJson();
            },
        }));
    };

    const classSection = h("section", { class: "w-full" },
        createClassSelection({
            value: classStats,
            onChange: (value) => {
                classStats = { ...value, name: classStats.name };
                if (getClassValidationError(classStats)) confirmed = false;
                renderJson();
            },
        }),
    );

    const confirmButton = h("button", {
        type: "button",
        class: "btn btn-primary btn-wide",
        onClick: () => {
            const validationError = getClassValidationError(classStats);
            if (validationError) {
                alert(validationError);
                return;
            }
            refreshSelectedAttacks(generateAbilities(buildCharacter()));
            alert(`Selected:\nElements: ${selectedElements.join(", ")}\nAffinities: ${selectedAffinities.join(", ")}\nFight Styles: ${selectedFightStyles.join(", ")}\nAttacks: ${ATTACK_INPUTS.flatMap(input => {
                const attack = attackBindings[input];
                return attack ? [`${input}: ${attack.name}`] : [];
            }).join(", ")}`);
            confirmed = true;
            renderJson();
        },
    }, "Confirm");

    const viewSheetButton = h("button", {
        type: "button",
        class: "view-character-sheet",
        hidden: true,
        onClick: () => onViewSheet(buildSheetData()),
    }, "View character sheet");

    // --- Initial render of dynamic sections ---
    renderSubElement();
    renderSummons();
    renderSingle();
    renderTransformation();
    renderAttack();
    renderJson();

    return h("div", { class: "card w-full max-w-3xl mx-auto bg-base-200 shadow-lg" },
        h("div", { class: "card-body flex flex-col items-center gap-6" },
            h("h2", { class: "card-title text-2xl font-bold mb-2", text: "Character Creator" }),
            h("label", { class: "w-full flex flex-col gap-1" },
                h("span", { text: "Character name" }),
                h("input", {
                    type: "text",
                    class: "input input-bordered w-full",
                    onInput: (event: Event) => {
                        classStats = { ...classStats, name: (event.target as HTMLInputElement).value.trim() };
                        renderJson();
                    },
                }),
            ),
            elementSection,
            subElementContainer,
            affinitySection,
            fightStyleSection,
            summonSection,
            classSection,
            singleContainer,
            transformationContainer,
            attackContainer,
            h("div", { class: "w-full flex flex-wrap justify-center gap-3" }, confirmButton, viewSheetButton),
            h("div", { class: "mt-4 text-sm text-base-content w-full" },
                h("strong", { text: "Character object:" }),
                jsonPre,
            ),
        ),
    );
}
