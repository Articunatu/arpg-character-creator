import { Attack } from "../models/attack";
import { Element } from "../models/elements";

function generateAttacks() : string[] {
    const elements: Element[] = [];
    const shapes: Attack[] = [];
    const allAttacks: string[] = [];

    for (const element of elements) {
        for (const shape of shapes) {
            allAttacks.push(`${element.toString()} ${shape.name}`);
        }
    }
    return allAttacks;
}