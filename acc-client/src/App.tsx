import { useState } from 'react';
import { Element } from './Element';
import './App.css';

function App() {
  const elementOptions = Object.values(Element);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    if (selected.length <= 3) {
      setSelectedElements(selected);
    }
  };

  const handleNext = () => {
    alert(`Selected elements: ${selectedElements.join(', ')}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
      <h2>Select up to 3 Elements</h2>
      <select multiple size={elementOptions.length} value={selectedElements} onChange={handleChange} style={{ fontSize: '1rem', padding: '0.5rem', width: '200px' }}>
        {elementOptions.map((el) => (
          <option key={el} value={el} disabled={selectedElements.length >= 3 && !selectedElements.includes(el)}>
            {el}
          </option>
        ))}
      </select>
      <button onClick={handleNext} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>Next</button>
    </div>
  );
}

export default App
