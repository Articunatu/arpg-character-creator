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

interface OptionRowProps {
    title: string;
    options: Option[];
    selectedId: string;
    onSelect: (id: string) => void;
}

interface CharacterPreviewProps {
    faceSrc: string;
    eyesSrc: string;
    hairSrc: string;
}

const PREVIEW_SIZE = 256;
const OPTION_PREVIEW_SIZE = 64;

function getSelectedOption(options: Option[], selectedId: string): Option | undefined {
    return options.find((option) => option.id === selectedId) ?? options[0];
}

function OptionRow({
    title,
    options,
    selectedId,
    onSelect,
}: OptionRowProps) {
    return (
        <div className="w-full max-w-xl">
            <div className="mb-2 font-semibold">{title}</div>

            <div className="flex flex-wrap justify-center gap-3">
                {options.map((option) => {
                    const isSelected = option.id === selectedId;

                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => onSelect(option.id)}
                            className={`btn btn-ghost rounded-lg border bg-base-100 p-2 shadow-sm transition duration-150 ease-in-out ${
                                isSelected
                                    ? 'border-primary ring-2 ring-primary'
                                    : 'border-base-300'
                            }`}
                            aria-pressed={isSelected}
                            title={option.label}
                        >
                            <img
                                src={option.src}
                                alt={option.label}
                                width={OPTION_PREVIEW_SIZE}
                                height={OPTION_PREVIEW_SIZE}
                            />
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

function CharacterPreview({
    faceSrc,
    eyesSrc,
    hairSrc,
}: CharacterPreviewProps) {
    const faceTexture = useMemo(() => Texture.from(faceSrc), [faceSrc]);
    const eyesTexture = useMemo(() => Texture.from(eyesSrc), [eyesSrc]);
    const hairTexture = useMemo(() => Texture.from(hairSrc), [hairSrc]);

    const center = PREVIEW_SIZE / 2;
    const anchor = { x: 0.5, y: 0.5 };

    return (
        <div className="overflow-hidden rounded-xl border border-base-300">
            <Application
                width={PREVIEW_SIZE}
                height={PREVIEW_SIZE}
                backgroundAlpha={0}
                antialias
                resolution={window.devicePixelRatio || 1}
            >
                <pixiContainer x={center} y={center}>
                    <pixiSprite texture={faceTexture} anchor={anchor} />
                    <pixiSprite texture={eyesTexture} anchor={anchor} />
                    <pixiSprite texture={hairTexture} anchor={anchor} />
                </pixiContainer>
            </Application>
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
    const face = getSelectedOption(faceOptions, faceId);
    const eyes = getSelectedOption(eyeOptions, eyesId);
    const hair = getSelectedOption(hairOptions, hairId);

    return (
        <>
            {face && eyes && hair && (
                <CharacterPreview
                    faceSrc={face.src}
                    eyesSrc={eyes.src}
                    hairSrc={hair.src}
                />
            )}

            <OptionRow
                title="Face"
                options={faceOptions}
                selectedId={faceId}
                onSelect={onFaceChange}
            />

            <OptionRow
                title="Eyes"
                options={eyeOptions}
                selectedId={eyesId}
                onSelect={onEyesChange}
            />

            <OptionRow
                title="Hair"
                options={hairOptions}
                selectedId={hairId}
                onSelect={onHairChange}
            />
        </>
    );
};
