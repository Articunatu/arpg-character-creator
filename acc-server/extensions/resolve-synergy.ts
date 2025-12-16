// import { SubElement } from "../models/elements";

// export function resolveSynergy(a: SubElement, b: SubElement): SynergyResult | null {
//     const key = `${a.element}-${b.element}`;
//     switch (key) {
//         case "Water-Lightning":
//         case "Lightning-Water":
//             return {
//                 name: "Electrocuted",
//                 damageMultiplier: 1.25,
//                 status: [{ name: "Stun", duration: 0.6 }],
//             };
//         case "Fire-Chemical":
//         case "Chemical-Fire":
//             return {
//                 name: "Ignited Toxins",
//                 damageMultiplier: 1.35,
//                 status: [{ name: "Poison", duration: 3 }],
//             };
//         case "Ice-Water":
//         case "Water-Ice":
//             return {
//                 name: "Frozen Solid",
//                 damageMultiplier: 1.1,
//                 status: [{ name: "Freeze", duration: 1.2 }],
//             };
//         case "Fire-Air":
//         case "Air-Fire":
//             return {
//                 name: "Firestorm",
//                 damageMultiplier: 1.2,
//                 special: { type: "AoE", radius: 2 },
//             };
//         case "Earth-Metal":
//         case "Metal-Earth":
//             return {
//                 name: "Shrapnel Burst",
//                 special: { type: "MultiHit", chains: 3 },
//             };
//         case "Space-Lightning":
//         case "Lightning-Space":
//             return {
//                 name: "Dimensional Overload",
//                 damageMultiplier: 1.5,
//                 status: [{ name: "Chaos", duration: 2 }],
//             };
//         default:
//             return null;
//     }
// }

// export interface SynergyResult {
//     name: string;
//     damageMultiplier?: number;
//     status?: StatusEffect[];
//     special?: SpecialBehavior;
// }
