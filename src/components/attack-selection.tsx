import type { Attack } from "../models/attack";
import type { Character } from "../models/character";

interface AttackSelectionProps {
    character: Character;
    selectedAttacks?: Attack[];
    onChange?: (attacks: Attack[]) => void;
}

export const AttackSelection: React.FC<AttackSelectionProps> = ({ character, selectedAttacks, onChange }) => {
    return (
        <div className="p-4">
            <h3 className="text-lg font-bold mb-2">Select 4 base attacks</h3>
            <div className="flex flex-wrap gap-2">
                
            </div>
        </div>
);}