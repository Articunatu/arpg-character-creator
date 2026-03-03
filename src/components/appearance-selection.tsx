import { Application } from '@pixi/react';
import { Texture } from 'pixi.js';
import React, { useMemo } from 'react';

export type Option = {
    id: string;
    label: string;
    src: string;
};

interface CharacterAppearanceProps {
    faceId: string;
    eyesId: string;
    hairId: string;
    onFaceChange: (id: string) => void;
    onEyesChange: (id: string) => void;
    onHairChange: (id: string) => void;
    faceOptions: Option[];
    eyeOptions: Option[];
    hairOptions: Option[];
}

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
        <div className="w-full max-w-xl">
            <div className="font-semibold mb-2">{title}</div>
            <div className="flex gap-3 flex-wrap justify-center">
                {options.map((opt) => {
                    const isSelected = opt.id === selectedId;
                    return (
                        <button
                            key={opt.id}
                            type="button"
                            onClick={() => onSelect(opt.id)}
                            className={`btn btn-ghost border ${isSelected ? 'border-primary' : 'border-base-300'} bg-base-100 p-2 rounded-lg transition duration-150 ease-in-out shadow-sm ${isSelected ? 'ring-2 ring-primary' : ''}`}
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

export const CharacterAppearance: React.FC<CharacterAppearanceProps> = ({
    faceId,
    eyesId,
    hairId,
    onFaceChange,
    onEyesChange,
    onHairChange,
    faceOptions,
    eyeOptions,
    hairOptions,
}) => {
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
        <>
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
        <OptionRow title="Face" options={faceOptions} selectedId={faceId} onSelect={onFaceChange} />
        <OptionRow title="Eyes" options={eyeOptions} selectedId={eyesId} onSelect={onEyesChange} />
        <OptionRow title="Hair" options={hairOptions} selectedId={hairId} onSelect={onHairChange} />
        </>
    );
}
