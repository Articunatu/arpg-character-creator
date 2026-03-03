import React, { useState } from "react";
import { type Element, ELEMENTS } from "../models/elements";

interface ElementSelectionProps {
	selectedElements?: Element[];
	onChange?: (elements: Element[]) => void;
}

export const ElementSelection: React.FC<ElementSelectionProps> = ({ selectedElements = [], onChange }) => {
	const [elements, setElements] = useState<Element[]>(selectedElements);

	const elementOptions = ELEMENTS;

	const handleToggle = (element: Element) => {
		let updated: Element[];
		if (elements.includes(element)) {
			updated = elements.filter(e => e !== element);
		} else {
			if (elements.length >= 3) return; 
			updated = [...elements, element];
		}
		setElements(updated);
		if (onChange) onChange(updated);
	};

	return (
		<div className="p-4">
			<h3 className="text-lg font-bold mb-2">Select between 1 and 3 elements, or none at all</h3>
			<div className="flex flex-wrap gap-2">
				{elementOptions.map(element => (
					<label key={element} className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-base-300 bg-base-100 hover:bg-base-200 transition">
						<input
							type="checkbox"
							className="checkbox checkbox-sm mr-1"
							checked={elements.includes(element)}
							onChange={() => handleToggle(element)}
							disabled={!elements.includes(element) && elements.length >= 3}
						/>
						<span className="text-sm">{element}</span>
					</label>
				))}
			</div>
			<div className="mt-4">
				<strong>Selected:</strong> {elements.join(", ") || "None"}
			</div>
		</div>
	);
};

