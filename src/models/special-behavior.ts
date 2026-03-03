import type { SpecialKind } from "./special-kind.ts";

export interface SpecialBehavior {
    kind: SpecialKind;
    // params are intentionally loose for flexibility (game code should validate types)
    params?: Record<string, number | string | boolean>;
}