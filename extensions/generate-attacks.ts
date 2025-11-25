import { Attack } from "../models/attack";

function generateAttacks() : string[] {
    const elements: Element[] = [];
    const shapes: Attack[] = [];
    const allAttacks: string[] = [];

    for (const element of elements) {
        for (const shape of shapes) {
            allAttacks.push(`${element} ${shape}`);
        }
    }
    return allAttacks;
}