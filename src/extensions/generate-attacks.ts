import type { Attack } from "../models/attack";
import { type SubElement } from "../models/elements";

export function generateAttacks() : Attack[] {
    const elements: SubElement[] = [];
    const attacks: Attack[] = [];
    const allAttacks: Attack[] =  [];
    
    for (const element of elements) {
        for (let shape of attacks) {
            shape.element = element;
        }
    }
    return attacks;
}