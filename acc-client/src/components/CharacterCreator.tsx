import { Application } from '@pixi/react';
import { Texture } from 'pixi.js';
import { useMemo, useState } from 'react';

type Option = {
  id: string;
  label: string;
  src: string;
};

const faceOptions: Option[] = [
  { id: 'face-1', label: 'Face 1', src: new URL('../assets/character/face-1.svg', import.meta.url).toString() },
  { id: 'face-2', label: 'Face 2', src: new URL('../assets/character/face-2.svg', import.meta.url).toString() },
  { id: 'face-3', label: 'Face 3', src: new URL('../assets/character/face-3.svg', import.meta.url).toString() },
];

const eyeOptions: Option[] = [
  { id: 'eyes-1', label: 'Eyes 1', src: new URL('../assets/character/eyes-1.svg', import.meta.url).toString() },
  { id: 'eyes-2', label: 'Eyes 2', src: new URL('../assets/character/eyes-2.svg', import.meta.url).toString() },
  { id: 'eyes-3', label: 'Eyes 3', src: new URL('../assets/character/eyes-3.svg', import.meta.url).toString() },
];

const hairOptions: Option[] = [
  { id: 'hair-1', label: 'Hair 1', src: new URL('../assets/character/hair-1.svg', import.meta.url).toString() },
  { id: 'hair-2', label: 'Hair 2', src: new URL('../assets/character/hair-2.svg', import.meta.url).toString() },
  { id: 'hair-3', label: 'Hair 3', src: new URL('../assets/character/hair-3.svg', import.meta.url).toString() },
];

function OptionRow({
  title,
  options,
  selectedId,
  onSelect,
}: {
  title: string;
  options: Option[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <div style={{ fontWeight: 600, marginBottom: 8 }}>{title}</div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        {options.map((opt) => {
          const isSelected = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              style={{
                border: isSelected ? '2px solid #000' : '1px solid #aaa',
                background: '#fff',
                padding: 8,
                borderRadius: 8,
                cursor: 'pointer',
              }}
              aria-pressed={isSelected}
              title={opt.label}
            >
              <img src={opt.src} alt={opt.label} width={64} height={64} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CharacterCreator() {
  const [faceId, setFaceId] = useState(faceOptions[0].id);
  const [eyesId, setEyesId] = useState(eyeOptions[0].id);
  const [hairId, setHairId] = useState(hairOptions[0].id);

  const faceSrc = faceOptions.find((o) => o.id === faceId)?.src ?? faceOptions[0].src;
  const eyesSrc = eyeOptions.find((o) => o.id === eyesId)?.src ?? eyeOptions[0].src;
  const hairSrc = hairOptions.find((o) => o.id === hairId)?.src ?? hairOptions[0].src;

  const faceTexture = useMemo(() => Texture.from(faceSrc), [faceSrc]);
  const eyesTexture = useMemo(() => Texture.from(eyesSrc), [eyesSrc]);
  const hairTexture = useMemo(() => Texture.from(hairSrc), [hairSrc]);

  const stageWidth = 256;
  const stageHeight = 256;
  const centerX = stageWidth / 2;
  const centerY = stageHeight / 2;
  const anchor = { x: 0.5, y: 0.5 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <h2 style={{ margin: 0 }}>Character Creator</h2>

      <div style={{ border: '1px solid #bbb', borderRadius: 12, overflow: 'hidden' }}>
        <Application
          width={stageWidth}
          height={stageHeight}
          backgroundAlpha={0}
          antialias
          resolution={window.devicePixelRatio || 1}
        >
          <pixiContainer x={centerX} y={centerY}>
            <pixiSprite texture={faceTexture} anchor={anchor} />
            <pixiSprite texture={eyesTexture} anchor={anchor} />
            <pixiSprite texture={hairTexture} anchor={anchor} />
          </pixiContainer>
        </Application>
      </div>

      <OptionRow title="Face" options={faceOptions} selectedId={faceId} onSelect={setFaceId} />
      <OptionRow title="Eyes" options={eyeOptions} selectedId={eyesId} onSelect={setEyesId} />
      <OptionRow title="Hair" options={hairOptions} selectedId={hairId} onSelect={setHairId} />

      <button
        type="button"
        onClick={() => {
          alert(`Selected: ${faceId}, ${eyesId}, ${hairId}`);
        }}
        style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
      >
        Confirm
      </button>
    </div>
  );
}
