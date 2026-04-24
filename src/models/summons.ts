import { Summon } from "../models/summon";

export const SUMMONS: Summon[] = Object.values(Summon).filter(
  (v) => typeof v === "string"
) as Summon[];
