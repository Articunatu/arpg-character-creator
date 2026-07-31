import { createElementSelection } from "./element-selection";
import { createSubElementSelection } from "./sub-element-selection";
import { createAffinitySelection } from "./affinity-selection";
import { createFightStyleSelection } from "./fight-style-selection";
import { createSummonSelection } from "./summon-selection";
import { createClassSelection } from "./class-selection";
import { createTransformationSelection } from "./transformation-selection";
import { createAttackSelection } from "./attack-selection";
import { SUB_ELEMENTS } from "../../models/sub-element-attacks";
import type { Element } from "../../models/elements";
import type { Affinity } from "../../models/affinity";
import type { FightStyle } from "../../models/fight-style";
import type { Summon } from "../../models/summon";
import type { Transformation } from "../../models/transformation";
import type { ClassInput } from "../../models/class-input";
import type { Character } from "../../models/character";
import type { Ability } from "../../extensions/generate-abilities";
import { h, mount } from "../dom";

export function createCharacterCreator(): HTMLElement {
    // --- State ---
    let selectedElements: Element[] = [];
    let selectedSubElements: string[] = [];
    let selectedAffinities: Affinity[] = [];
    let selectedFightStyles: FightStyle[] = [];
    let selectedSummons: Summon[] = [];
    let selectedSingle = "";
    let selectedTransformation: Transformation | null = null;
    let selectedAttacks: Ability[] = [];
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

    const renderAttack = () => {
        const character = buildCharacter();
        if (character.transformation) {
            mount(attackContainer, createAttackSelection({
                character,
                selectedAttacks,
                onChange: (attacks) => {
                    selectedAttacks = attacks;
                    renderJson();
                },
            }));
        } else {
            mount(attackContainer, null);
        }
    };

    const renderJson = () => {
        const character = buildCharacter();
        const attacks = selectedAttacks.map(a => ({
            name: a.name,
            damage: a.stats.damage,
            speed: a.stats.speed,
            cost: a.cost,
            damageType: a.damageType,
        }));

        jsonPre.className = `${!confirmed ? "mockup-code " : ""}bg-base-100 p-2 rounded-md overflow-x-auto border border-base-300 mt-2`;
        jsonPre.textContent = JSON.stringify(
            confirmed ? { ...character, attacks } : character,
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
            onChange: (affinities) => {
                selectedAffinities = affinities;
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

    const summonSection = h("section", { class: "w-full" },
        createSummonSelection({
            selectedSummons,
            onChange: (summons) => {
                selectedSummons = summons;
                renderSingle();
                renderTransformation();
                renderAttack();
                renderJson();
            },
        }),
    );

    const classSection = h("section", { class: "w-full" },
        createClassSelection({
            value: classStats,
            onChange: (value) => {
                classStats = value;
                renderJson();
            },
        }),
    );

    const confirmButton = h("button", {
        type: "button",
        class: "btn btn-primary btn-wide",
        onClick: () => {
            alert(`Selected:\nElements: ${selectedElements.join(", ")}\nAffinities: ${selectedAffinities.join(", ")}\nFight Styles: ${selectedFightStyles.join(", ")}\nAttacks: ${selectedAttacks.map(a => a.name).join(", ")}`);
            confirmed = true;
            renderJson();
        },
    }, "Confirm");

    // --- Initial render of dynamic sections ---
    renderSubElement();
    renderSingle();
    renderTransformation();
    renderAttack();
    renderJson();

    return h("div", { class: "card w-full max-w-3xl mx-auto bg-base-200 shadow-lg" },
        h("div", { class: "card-body flex flex-col items-center gap-6" },
            h("h2", { class: "card-title text-2xl font-bold mb-2", text: "Character Creator" }),
            elementSection,
            subElementContainer,
            affinitySection,
            fightStyleSection,
            summonSection,
            classSection,
            singleContainer,
            transformationContainer,
            attackContainer,
            h("div", { class: "w-full flex justify-center" }, confirmButton),
            h("div", { class: "mt-4 text-sm text-base-content w-full" },
                h("strong", { text: "Character object:" }),
                jsonPre,
            ),
        ),
    );
}
