
export interface ClassInput {
    name: string;
    health: number;
    strength: number;
    toughness: number;
    magic: number;
    composition: number;
    agility: number;

    //Sum of all the above stats <= 18
}