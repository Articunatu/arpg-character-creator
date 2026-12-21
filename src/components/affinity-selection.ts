import { type Affinity, type AffinityLevel, AFFINITIES, AFFINITY_LEVELS } from "../models/affinity";
import { h } from "../vanilla/dom";

export interface AffinitySelectionProps {
    selectedAffinities?: Affinity[];
    summonAffinityId?: string;
    onChange?: (affinities: Affinity[], levels: Partial<Record<Affinity, AffinityLevel>>) => void;
}

export function createAffinitySelection({ selectedAffinities = [], summonAffinityId, onChange }: AffinitySelectionProps): HTMLElement {
    const affinities = [...selectedAffinities];
    const levels: Partial<Record<Affinity, AffinityLevel>> = {};

    const handleToggle = (affinity: Affinity) => {
        const idx = affinities.indexOf(affinity);
        if (idx >= 0) {
            affinities.splice(idx, 1);
        } else {
            if (affinities.length >= 3) return;
            affinities.push(affinity);
        }
        notify();
        render();
    };

    const notify = () => onChange?.([...affinities], { ...levels });

    const container = h("div", { class: "p-4" });

    const render = () => {
        const options = AFFINITIES.map(affinity =>
            h("div", { class: "flex items-center gap-2" },
            h("label", { class: "flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition" },
                h("input", {
                    type: "checkbox",
                    id: affinity === "Summon" ? summonAffinityId : undefined,
                    class: "checkbox checkbox-sm mr-1",
                    checked: affinities.includes(affinity),
                    disabled: !affinities.includes(affinity) && affinities.length >= 3,
                    onChange: () => handleToggle(affinity),
                }),
                h("span", { class: "text-sm", text: affinity }),
            ),
            affinities.includes(affinity)
                ? h("select", {
                    "aria-label": `${affinity} level`,
                    class: "select select-bordered select-sm",
                    onChange: (event: Event) => {
                        levels[affinity] = Number((event.target as HTMLSelectElement).value) as AffinityLevel;
                        notify();
                    },
                }, ...AFFINITY_LEVELS[affinity].map(level =>
                    h("option", {
                        value: level,
                        selected: level === (levels[affinity] ?? AFFINITY_LEVELS[affinity][0]),
                        text: `Level ${level}`,
                    }),
                ))
                : null,
            )
        );

        container.replaceChildren(
            h("h3", { class: "text-lg font-bold mb-2", text: "Select between 1 and 3 affinities, or none at all" }),
            h("div", { class: "flex flex-wrap gap-2" }, ...options),
            h("div", { class: "mt-4" },
                h("strong", { text: "Selected:" }),
                document.createTextNode(" " + (affinities.join(", ") || "None")),
            ),
        );
    };

    render();
    return container;
}
