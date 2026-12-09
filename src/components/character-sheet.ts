import type { AttackInput } from "./attack-selection";
import { AFFINITY_LEVELS } from "../models/affinity";
import type { Character } from "../models/character";
import { SUB_ELEMENTS } from "../models/sub-element-attacks";
import { h } from "../vanilla/dom";

interface SheetAttack {
    input: AttackInput;
    name: string;
    damage: number;
    speed: number;
    cost: number;
    damageType: string;
    range: number;
    startup: number;
    cooldown: number;
    activeTime: number;
    status: string[];
}

export type CharacterSheetData = Character & { attacks: SheetAttack[] };

export function createCharacterSheet(character: CharacterSheetData, onBack: () => void): HTMLElement {
    const stats = [
        ["Health", character.health],
        ["Strength", character.strength],
        ["Toughness", character.toughness],
        ["Magic", character.magic],
        ["Composition", character.composition],
        ["Agility", character.agility],
    ] as const;
    const profile = [
        ["Elements", character.elements.join(", ")],
        ["Sub-elements", character.subElements.map(id => SUB_ELEMENTS.find(sub => sub.id === id)?.name ?? id).join(", ")],
        ["Affinities", character.affinities.map(affinity =>
            `${affinity} Lv. ${character.affinityLevels?.[affinity] ?? AFFINITY_LEVELS[affinity][0]}`).join(", ")],
        ["Fight styles", character.fightStyles.join(", ")],
        ["Summons", character.summons.join(", ")],
        ["Specialization", character.specialization],
        ["Transformation", character.transformation ?? ""],
    ].filter(([, value]) => Boolean(value));

    const copyStatus = h("span", { role: "status", class: "sheet-copy-status" });
    const copyButton = h("button", {
        type: "button",
        class: "sheet-button sheet-button-primary",
        onClick: async () => {
            const paste = [
                character.name,
                ...profile.map(([label, value]) => `${label}: ${value}`),
                stats.map(([label, value]) => `${label} ${value}`).join(" / "),
                "",
                ...character.attacks.map(attack => `- [${attack.input}] ${attack.name}`),
            ].join("\n").trim();
            try {
                await navigator.clipboard.writeText(paste);
                copyStatus.textContent = "Copied.";
            } catch {
                copyStatus.textContent = "Couldn’t copy. You can select the sheet text manually.";
            }
        },
    }, "Copy as text");

    return h("main", { class: "character-sheet", tabindex: -1 },
        h("nav", { class: "sheet-nav", "aria-label": "Character sheet" },
            h("button", { type: "button", class: "sheet-button", onClick: onBack }, "← Back to editor"),
            h("div", { class: "sheet-copy" }, copyButton, copyStatus),
        ),
        h("article", { class: "sheet-card" },
            h("header", { class: "sheet-header" },
                h("p", { class: "sheet-eyebrow", text: "Character sheet" }),
                h("h1", { text: character.name }),
                profile.length ? h("dl", { class: "sheet-profile" }, ...profile.map(([label, value]) =>
                    h("div", {}, h("dt", { text: label }), h("dd", { text: value })))) : null,
            ),
            h("section", { class: "sheet-section" },
                h("h2", { text: "Stats" }),
                h("dl", { class: "sheet-stats" }, ...stats.map(([label, value]) =>
                    h("div", {}, h("dt", { text: label }), h("dd", { text: String(value) })))),
            ),
            h("section", { class: "sheet-section" },
                h("h2", { text: "Controller loadout" }),
                character.attacks.length
                    ? h("ul", { class: "sheet-attacks" }, ...character.attacks.map(attack =>
                        h("li", {},
                            h("kbd", { text: attack.input }),
                            h("div", {},
                                h("h3", { text: attack.name }),
                                h("p", { text: [
                                    attack.damageType, `Damage ${attack.damage}`, `Speed ${attack.speed}`, `Cost ${attack.cost}`,
                                    `Range ${attack.range}`, `Startup ${attack.startup}`, `Cooldown ${attack.cooldown}`,
                                    `Active ${attack.activeTime}`, ...attack.status,
                                ].join(" · ") }),
                            ),
                        )))
                    : h("p", { class: "sheet-empty", text: "No attacks assigned." }),
            ),
        ),
    );
}
