import type { Element } from "./elements";
import type { SpecialBehavior } from "./special-behavior";
import type { Affinity } from "./affinity";

export type SubElement = {
    id: string;
    name: string;

    element: Element;

    // core combat identity
    modifiers: {
        damageMultiplier?: number;
        speedMultiplier?: number;
        rangeMultiplier?: number;
        hitboxMultiplier?: number;
        startupMultiplier?: number;
        knockbackMultiplier?: number;
        durationMultiplier?: number;
        costMultiplier?: number;
        rechargeMultiplier?: number;
    };

    damageType: "force" | "thermal" | "energy" | "hybrid";
    status?: string[];
    special?: SpecialBehavior;
    notes?: string; 

    // NEW 👇
    selectable?: boolean;     // can player pick it?
    derivesInto?: string[];   // expands into other sub-elements
    balanceModifier?: number;
    balanceModifiers?: Partial<Record<Affinity, number>>;
};