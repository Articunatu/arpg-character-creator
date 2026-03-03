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
		<div>
			<h3>Select between 1 and 3 elements, or non at all</h3>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
				{elementOptions.map(element => (
					<label key={element} style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
						<input
							type="checkbox"
							checked={elements.includes(element)}
							onChange={() => handleToggle(element)}
							disabled={!elements.includes(element) && elements.length >= 3}
						/>
						{element}
					</label>
				))}
			</div>
			<div style={{ marginTop: "1rem" }}>
				<strong>Selected:</strong> {elements.join(", ") || "None"}
			</div>
		</div>
	);
};

