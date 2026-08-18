import type { Affinity } from "./affinity";
import type { FightStyle } from "./fight-style";
import type { SubElement } from "./sub-element";
import type { Summon } from "./summon";

export interface Speciality {
    id: string;
    name: SubElement | Affinity | FightStyle | Summon;
    description: string;
}