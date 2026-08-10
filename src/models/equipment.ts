import type { Character } from "./character";

export interface Equipment {
    id: string;
    name: string;
    description: string;
    associatedCharacters: Character[];
}