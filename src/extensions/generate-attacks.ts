import { Attack } from "../models/attack";
import { SubElement } from "../models/elements";

export function generateAttacks() : Attack[] {
    const elements: SubElement[] = [];
    const attacks: Attack[] = [];
    var allAttacks: Attack[] =  [];
    
    for (const element of elements) {
        for (let shape of attacks) {
            shape.element = element;
        }
    }
    return attacks;
}