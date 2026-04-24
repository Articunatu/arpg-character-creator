// ...existing code...
export const SubElement = {
    // GRASS
    Wood: "wood",
    Leaf: "leaf",
    Web: "web",
    Garn: "garn",

    // FIRE
    Flames: "flames",
    Lava: "lava",

    // WATER
    Water: "water",
    Steam: "steam",
    Blood: "blood",

    // ICE
    Ice: "ice",

    // LIGHTNING
    Electricity: "electricity",
    Laser: "laser",
    Nerve: "nerve",

    // AIR
    Wind: "wind",
    Pressure: "pressure",
    Sound: "sound",

    // EARTH
    Rock: "rock",
    Sand: "sand",
    Mud: "mud",

    // METAL
    Magnetism: "magnetism",
    Metal: "metal",

    // CHEMICAL
    Toxic: "toxic",
    Acid: "acid",
    Gas: "gas",
    Oil: "oil",
    Explosive: "explosive",

    // RAY
    Energy: "energy",
    Spell: "spell",
    Light: "light",
    Body: "body",

    Soulcast: "soulcast",
    Swap: "swap",
    Set: "set",

    // SPACE
    Darkness: "darkness",
    Time: "time",
    Atomic: "atomic",
    Force: "force",
    Teleport: "teleport"
} as const;

export type SubElement = typeof SubElement[keyof typeof SubElement];

// List of all sub-elements as objects with id, name, and element
export const SUB_ELEMENTS: import("./elements").SubElement[] = [
    // GRASS
    { id: "wood", name: "Wood", element: "Grass" },
    { id: "leaf", name: "Leaf", element: "Grass" },
    { id: "web", name: "Web", element: "Grass" },
    { id: "garn", name: "Garn", element: "Grass" },

    // FIRE
    { id: "flames", name: "Flames", element: "Fire" },
    { id: "lava", name: "Lava", element: "Fire" },

    // WATER
    { id: "water", name: "Water", element: "Water" },
    { id: "steam", name: "Steam", element: "Water" },
    { id: "blood", name: "Blood", element: "Water" },

    // ICE
    { id: "ice", name: "Ice", element: "Ice" },

    // LIGHTNING
    { id: "electricity", name: "Electricity", element: "Lightning" },
    { id: "laser", name: "Laser", element: "Lightning" },
    { id: "nerve", name: "Nerve", element: "Lightning" },

    // AIR
    { id: "wind", name: "Wind", element: "Air" },
    { id: "pressure", name: "Pressure", element: "Air" },
    { id: "sound", name: "Sound", element: "Air" },

    // EARTH
    { id: "rock", name: "Rock", element: "Earth" },
    { id: "sand", name: "Sand", element: "Earth" },
    { id: "mud", name: "Mud", element: "Earth" },

    // METAL
    { id: "magnetism", name: "Magnetism", element: "Metal" },
    { id: "metal", name: "Metal", element: "Metal" },

    // CHEMICAL
    { id: "toxic", name: "Toxic", element: "Chemical" },
    { id: "acid", name: "Acid", element: "Chemical" },
    { id: "gas", name: "Gas", element: "Chemical" },
    { id: "oil", name: "Oil", element: "Chemical" },
    { id: "explosive", name: "Explosive", element: "Chemical" },

    // RAY
    { id: "energy", name: "Energy", element: "Ray" },
    { id: "spell", name: "Spell", element: "Ray" },
    { id: "light", name: "Light", element: "Ray" },
    { id: "body", name: "Body", element: "Ray" },

    // RAY (specials)
    { id: "soulcast", name: "Soulcast", element: "Ray" },
    { id: "swap", name: "Swap", element: "Ray" },
    { id: "set", name: "Set", element: "Ray" },

    // SPACE
    { id: "darkness", name: "Darkness", element: "Space" },
    { id: "time", name: "Time", element: "Space" },
    { id: "atomic", name: "Atomic", element: "Space" },
    { id: "force", name: "Force", element: "Space" },
    { id: "teleport", name: "Teleport", element: "Space" },
];