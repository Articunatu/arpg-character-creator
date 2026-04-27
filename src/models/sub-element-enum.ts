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
export type SubElementWithDamageType = import("./elements").SubElement;
export const SUB_ELEMENTS: import("./elements").SubElement[] = [
    // GRASS
    { id: "wood", name: "Wood", element: "Grass", damageType: "force" },
    { id: "leaf", name: "Leaf", element: "Grass", damageType: "force" },
    { id: "web", name: "Web", element: "Grass", damageType: "force" },
    { id: "garn", name: "Garn", element: "Grass", damageType: "force" },

    // FIRE
    { id: "flames", name: "Flames", element: "Fire", damageType: "thermal" },
    { id: "lava", name: "Lava", element: "Fire", damageType: "thermal" },

    // WATER
    { id: "water", name: "Water", element: "Water", damageType: "force" },
    { id: "steam", name: "Steam", element: "Water", damageType: "force" },
    { id: "blood", name: "Blood", element: "Water", damageType: "force" },

    // ICE
    { id: "ice", name: "Ice", element: "Ice", damageType: "force" },
    { id: "freeze", name: "Freeze", element: "Ice", damageType: "thermal" },

    // LIGHTNING
    { id: "electricity", name: "Electricity", element: "Lightning", damageType: "thermal" },
    { id: "laser", name: "Laser", element: "Lightning", damageType: "thermal" },
    { id: "nerve", name: "Nerve", element: "Lightning", damageType: "thermal" },

    // AIR
    { id: "wind", name: "Wind", element: "Air", damageType: "force" },
    { id: "pressure", name: "Pressure", element: "Air", damageType: "force" },
    { id: "sound", name: "Sound", element: "Air", damageType: "force" },

    // EARTH
    { id: "rock", name: "Rock", element: "Earth", damageType: "force" },
    { id: "sand", name: "Sand", element: "Earth", damageType: "force" },
    { id: "mud", name: "Mud", element: "Earth", damageType: "force" },

    // METAL
    { id: "magnetism", name: "Magnetism", element: "Metal" },
    { id: "metal", name: "Metal", element: "Metal", damageType: "force" },

    // CHEMICAL
    { id: "toxic", name: "Toxic", element: "Chemical", damageType: "thermal" },
    { id: "acid", name: "Acid", element: "Chemical", damageType: "thermal" },
    { id: "gas", name: "Gas", element: "Chemical", damageType: "thermal" },
    { id: "oil", name: "Oil", element: "Chemical", damageType: "thermal" },
    { id: "explosive", name: "Explosive", element: "Chemical", damageType: "thermal" },

    // RAY
    { id: "energy", name: "Energy", element: "Ray", damageType: "thermal" },
    { id: "spell", name: "Spell", element: "Ray", damageType: "thermal" },
    { id: "light", name: "Light", element: "Ray", damageType: "thermal" },
    { id: "body", name: "Body", element: "Ray", damageType: "force" },

    // RAY (specials)
    { id: "soulcast", name: "Soulcast", element: "Ray" },
    { id: "swap", name: "Swap", element: "Ray" },
    { id: "set", name: "Set", element: "Ray" },

    // SPACE
    { id: "darkness", name: "Darkness", element: "Space", damageType: "thermal" },
    { id: "time", name: "Time", element: "Space", damageType: "thermal" },
    { id: "atomic", name: "Atomic", element: "Space", damageType: "thermal" },
    { id: "force", name: "Force", element: "Space", damageType: "force" },
    { id: "teleport", name: "Teleport", element: "Space" },
];