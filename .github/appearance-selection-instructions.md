# 2D Character Creator — Architecture & Implementation Instructions

## Purpose

This project is a 2D character creator built with:

- React
- TypeScript
- PixiJS

> **React is the source of truth for character configuration. PixiJS is a rendering projection of that configuration. Never make PixiJS sprite state the source of truth.**

The character is constructed from independently selectable visual parts such as:

- Face shape
- Eyes
- Eyebrows
- Nose
- Mouth
- Hair
- Accessories
- Body/clothing, where applicable

The system must be designed around **layered 2D composition**, reusable assets, predictable rendering order, and clean separation between character state and PixiJS rendering.

---

# Core Architecture

## React owns state and UI

React is responsible for:

- Character customization state
- Selected options
- Character editor UI
- Category selection
- Asset selection
- Color selection
- Persisting/loading character configurations

React should NOT contain PixiJS rendering logic unless required for integration.

Example:

```ts
interface CharacterConfig {
    face: string;
    eyes: string;
    eyebrows: string;
    nose: string;
    mouth: string;
    hairstyle: string;
    hairColor: string;
}

React updates this configuration.

PixiJS owns rendering

PixiJS is responsible for:

Creating sprites
Managing textures
Managing containers
Applying tint/color
Positioning character layers
Rendering the final composed character
Updating visual state when CharacterConfig changes

The PixiJS renderer should consume character configuration rather than directly manipulating React state.

Conceptually:

React UI
   │
   │ CharacterConfig
   ▼
Character Renderer
   │
   ▼
PixiJS Containers / Sprites
   │
   ▼
Canvas

Do not couple UI controls directly to individual PixiJS sprites.

Coordinate System

All character assets must use a shared coordinate system.

Every interchangeable asset should preferably have:

The same canvas dimensions
The same resolution
The same origin
The same character positioning
The same scale
Consistent alignment

For example:

1024 × 1024


face_01.png
face_02.png
eyes_01.png
eyes_02.png
nose_01.png
mouth_01.png
hair_01_back.png
hair_01_front.png

All assets should align when placed at the same position.

Prefer:

sprite.position.set(0, 0);

over maintaining large numbers of per-asset positional offsets.

Avoid creating combination-specific positioning data such as:

eyesForFace3Offset
noseForFace7Offset
mouthForFace2Eyes4Offset

unless absolutely necessary.

The asset pipeline should solve alignment problems whenever possible.

Character Layer Architecture

The character should be composed from explicit rendering layers.

A typical layer structure is:

Character
│
├── Body
├── BackHair
├── Neck
├── Head
├── Ears
├── Eyes
├── Eyebrows
├── Nose
├── Mouth
├── FrontHair
└── Accessories

The exact layers may evolve according to the art style.

Do NOT assume every character needs every layer.

The important principle is:

Layer according to visual occlusion.

If something must appear behind the head, it belongs in a back layer.

If something must appear in front of the face, it belongs in a front layer.

Hair Architecture

Hair should generally NOT be represented as a single image.

Hair should be modeled as a collection of layers where necessary.

The default model is:

BackHair
   ↓
Head / Face
   ↓
Face Features
   ↓
FrontHair

This allows hairstyles to contain:

Hair behind the head
Hair surrounding the sides of the head
Bangs
Hair covering parts of the forehead
Hair overlapping the eyes

without requiring the entire hairstyle to be baked into one image.

Hairstyle Data Model

A hairstyle should be represented as a preset composed of one or more assets.

Prefer:

interface Hairstyle {
    id: string;


    layers: {
        back?: string;
        middle?: string;
        front?: string;
    };
}

Example:

const hairstyle: Hairstyle = {
    id: "long_01",


    layers: {
        back: "hair_long_back",
        front: "hair_long_front",
    },
};

Another hairstyle may use additional layers:

const hairstyle: Hairstyle = {
    id: "heavy_bangs_01",


    layers: {
        back: "hair_heavy_bangs_back",
        middle: "hair_heavy_bangs_middle",
        front: "hair_heavy_bangs_front",
    },
};

Do not require every hairstyle to contain every layer.

Optional layers should be supported.

Do Not Expose Hair Layers as Independent User Choices

The user should normally select:

Hairstyle:
    Short
    Long
    Ponytail
    Bob
    etc.

rather than:

Back Hair:
    ...
Front Hair:
    ...

unless the product explicitly requires modular hair customization.

The hairstyle preset determines which layers are used.

For example:

{
    id: "ponytail_01",


    layers: {
        back: "ponytail_back",
        front: "ponytail_front"
    }
}

The UI selects ponytail_01.

The renderer resolves the individual assets.

This prevents incompatible combinations of hair pieces.

Hair Color

Hair style and hair color should be separate concepts.

Do NOT create separate assets for every color:

short_black.png
short_brown.png
short_blonde.png
short_red.png

Prefer:

short_back.png
short_front.png

combined with a selected hair color.

Example:

interface HairColor {
    id: string;
    value: number;
}

Where appropriate, PixiJS tint may be used:

sprite.tint = hairColor;

For more advanced coloring requirements, use a shader/filter rather than duplicating texture assets.

Do not introduce shader complexity unless the visual requirements justify it.

Rendering Order

Use an explicit and predictable rendering order.

Example:

0   Body
1   BackHair
2   Neck
3   Head
4   Ears
5   Eyes
6   Eyebrows
7   Nose
8   Mouth
9   FrontHair
10  Accessories

The exact order may change as the project develops.

However:

Do not rely on accidental insertion order.
Do not scatter z-index values throughout unrelated components.
Centralize layer ordering.
Keep rendering order easy to inspect.

Prefer a dedicated layer definition:

enum CharacterLayer {
    Body = 0,
    BackHair = 10,
    Neck = 20,
    Head = 30,
    Ears = 40,
    Eyes = 50,
    Eyebrows = 60,
    Nose = 70,
    Mouth = 80,
    FrontHair = 90,
    Accessories = 100,
}

or an equivalent ordered configuration.

Avoid magic numbers without explanation.

Hair Occlusion

Hair must be split when a hairstyle requires different parts of the hair to exist on different sides of other character elements.

For example:

Back Hair
    ↓
Head
    ↓
Eyes
    ↓
Bangs

This is preferable to baking everything into:

CompleteHair.png

when the hairstyle needs to overlap the face.

However, do NOT automatically split every hairstyle into many layers.

Use the minimum number of layers required by the visual design.

Simple hairstyle:

BackHair
FrontHair

Complex hairstyle:

BackHair
MiddleHair
FrontHair

The guiding rule is:

Split hair based on occlusion requirements, not arbitrary conventions.

Asset Naming

Use predictable asset names.

Examples:

hair_short_back
hair_short_front


hair_long_back
hair_long_front


hair_ponytail_back
hair_ponytail_front


eyes_01
eyes_02


nose_01
nose_02


mouth_01
mouth_02


face_round
face_square
face_oval

Do not encode unrelated customization combinations into asset names.

Avoid:

girl_face3_eyes2_nose1_hair4.png

Each asset should represent a reusable visual component.

Asset Registry

Prefer a centralized registry for available character assets.

For example:

interface CharacterAssets {
    faces: FaceAsset[];
    eyes: EyesAsset[];
    eyebrows: EyebrowAsset[];
    noses: NoseAsset[];
    mouths: MouthAsset[];
    hairstyles: Hairstyle[];
}

Example:

const characterAssets: CharacterAssets = {
    faces: [...],
    eyes: [...],
    eyebrows: [...],
    noses: [...],
    mouths: [...],
    hairstyles: [...],
};

The renderer should resolve IDs through this data rather than hardcoding individual filenames throughout rendering code.

Character Configuration

The character configuration should contain selections, not PixiJS objects.

Good:

interface CharacterConfig {
    face: string;
    eyes: string;
    eyebrows: string;
    nose: string;
    mouth: string;
    hairstyle: string;
    hairColor: string;
}

Bad:

interface CharacterConfig {
    faceSprite: Sprite;
    eyesSprite: Sprite;
    hairSprite: Sprite;
}

Character state should remain serializable.

This allows:

Saving characters
Loading characters
Sharing characters
Undo/redo
URL serialization
Local storage
Backend persistence

without serializing PixiJS objects.

React ↔ PixiJS Boundary

Keep the boundary clear.

React:

User clicks "Blue Eyes"
        ↓
React updates CharacterConfig

Renderer:

CharacterConfig changes
        ↓
Resolve assets
        ↓
Update PixiJS sprites
        ↓
Render

Avoid:

React button
    ↓
Directly manipulate Pixi Sprite
    ↓
Update React state separately

This creates two competing sources of truth.

The character configuration should be the source of truth.

PixiJS Containers

Prefer containers representing meaningful visual groups.

For example:

characterContainer
├── bodyContainer
├── backHairContainer
├── headContainer
├── faceFeaturesContainer
├── frontHairContainer
└── accessoriesContainer

This makes complex hairstyles easier to manage.

Do not create unnecessary containers for every individual sprite.

Use containers when they provide:

Layer organization
Transform grouping
Visibility control
Easier replacement
Easier debugging
Sprite Lifecycle

Avoid unnecessarily destroying and recreating the entire character whenever one option changes.

Prefer updating the affected sprite or texture.

For example:

Change eyes
    ↓
Replace/update eyes texture


Change hairstyle
    ↓
Update hair layer sprites


Change face
    ↓
Update face texture

However, prioritize correctness and simplicity over premature optimization.

Do not build an elaborate object pool or texture management system unless profiling demonstrates a need.

Texture Management

Prefer PixiJS texture reuse.

Do not repeatedly load the same texture whenever a user changes a selection.

Use an appropriate asset-loading strategy and cache/reuse textures.

Conceptually:

const texture = textureRegistry.get(assetId);
sprite.texture = texture;

Avoid:

new Sprite(await loadTexture(...))

on every UI interaction if the same asset has already been loaded.

Rendering Performance

The character creator should be lightweight enough to support rapid customization.

Changing:

Eyes
Nose
Mouth
Face
Hair
Hair color

should not cause unnecessary React or PixiJS reconstruction.

Avoid recreating the entire PixiJS application when character configuration changes.

The Pixi application should normally have a stable lifecycle.

Character visual state should update within the existing Pixi scene.

React Component Structure

A reasonable structure is:

CharacterCreator
├── CharacterPreview
│   └── PixiCharacterRenderer
│
├── CustomizationPanel
│   ├── FaceSelector
│   ├── EyesSelector
│   ├── EyebrowSelector
│   ├── NoseSelector
│   ├── MouthSelector
│   ├── HairstyleSelector
│   └── HairColorSelector
│
└── CharacterControls

Keep UI components focused on selection.

Do not put character composition logic inside selector components.

Renderer Structure

A reasonable conceptual structure:

PixiCharacterRenderer
│
├── CharacterContainer
│
├── BodyLayer
├── BackHairLayer
├── HeadLayer
├── FaceFeatureLayer
├── FrontHairLayer
└── AccessoryLayer

The implementation does not have to exactly match this structure, but responsibilities should remain similarly separated.

Avoid Premature Abstraction

Do not introduce a generic "everything renderer" framework before the actual character system requires it.

Avoid overengineering.

For example, do not create:

UniversalComposableSpriteSystem<T>

simply because the character has multiple layers.

A straightforward implementation using:

CharacterRenderer
Hairstyle
CharacterConfig
CharacterAssets

is preferred.

Introduce additional abstractions only when there is a demonstrated need.

Important Design Principle

The character creator is fundamentally a composition system, not a collection of pre-rendered characters.

Think:

Character
=
Body
+
Face
+
Eyes
+
Eyebrows
+
Nose
+
Mouth
+
Hairstyle
+
Hair Color
+
Accessories

rather than:

Character
=
One Complete Image

This should guide future implementation decisions.

When Adding New Character Parts

Whenever a new customization category is introduced:

Determine whether it should be an independent visual layer.
Define its rendering position relative to existing layers.
Define a serializable ID.
Add it to the asset registry.
Add it to CharacterConfig.
Add a selector/UI component if needed.
Update the Pixi renderer.
Do not couple it directly to React UI state.
Ensure assets use the shared coordinate system.
Consider occlusion with hair and accessories.
When Adding New Hairstyles

For every new hairstyle:

Determine whether it requires a back layer.
Determine whether it requires a front layer.
Add additional layers only if necessary.
Keep the hairstyle as a single user-selectable preset.
Reuse the hairstyle across different face/eye/nose/mouth combinations.
Keep hair color separate from hairstyle identity.
Ensure all layers share the character coordinate system.
Verify the hairstyle against all supported face shapes.
Check whether bangs overlap eyes correctly.
Avoid baking unrelated facial features into the hair texture.
Compatibility Considerations

Not every combination of assets is necessarily visually valid.

If a particular hairstyle does not work with a particular face shape, prefer explicit compatibility metadata over special-case rendering logic.

For example:

interface Hairstyle {
    id: string;


    layers: {
        back?: string;
        middle?: string;
        front?: string;
    };


    supportedFaces?: string[];
}

Only introduce compatibility restrictions if the artwork actually requires them.

Do not add restrictions preemptively.

Debugging

Provide a practical way to inspect character layers during development.

A development-only debug mode may show:

[x] Body
[x] Back Hair
[x] Head
[x] Eyes
[x] Eyebrows
[x] Nose
[x] Mouth
[x] Front Hair
[x] Accessories

This is particularly useful for diagnosing:

Incorrect layer order
Hair occlusion
Misaligned assets
Incorrect texture loading
Incorrect hair color
Sprite positioning

Do not expose debug controls in production unless explicitly required.

General Coding Rules

When implementing features:

Use TypeScript.
Prefer explicit types for domain models.
Keep character state serializable.
Keep React responsible for UI/state.
Keep PixiJS responsible for rendering.
Keep asset definitions data-driven.
Avoid hardcoded asset combinations.
Avoid duplicated rendering logic.
Avoid magic layer-order numbers.
Prefer small focused components/classes.
Do not introduce abstractions without a concrete need.
Preserve existing architecture when modifying unrelated features.
Do not rewrite working systems merely to fit a preferred architecture.
Decision Rule

When deciding how to implement a new character customization feature, ask:

Is this state or rendering?
What layer should it occupy?
Does it need to overlap another layer?
Can it be represented by a reusable asset?
Does it need multiple visual layers?
Can the user-facing choice remain a single preset?
Can the state remain serializable?
Can the renderer consume the state without knowing about React UI components?

Prefer the simplest implementation that satisfies these rules.