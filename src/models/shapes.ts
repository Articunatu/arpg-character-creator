import type { Attack } from "./attack";

export const CREATION_SHAPES: Attack[] = [
	{ name: "Bomb / Ball", speed: 4, damage: 8, cost: 4, recharge: 7, startup: 4, range: 6, hitbox: [], knockback: 7, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Beam", speed: 9, damage: 6, cost: 3, recharge: 5, startup: 2, range: 10, hitbox: [], knockback: 4, lasting: 4, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Geometry", speed: 6, damage: 6, cost: 3, recharge: 5, startup: 3, range: 6, hitbox: [], knockback: 5, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Golem", speed: 2, damage: 9, cost: 7, recharge: 9, startup: 6, range: 3, hitbox: [], knockback: 8, lasting: 8, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Pillar", speed: 1, damage: 7, cost: 5, recharge: 8, startup: 5, range: 5, hitbox: [], knockback: 6, lasting: 7, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Projectile(s)", speed: 8, damage: 6, cost: 3, recharge: 4, startup: 2, range: 9, hitbox: [], knockback: 5, lasting: 2, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Spikes", speed: 2, damage: 8, cost: 4, recharge: 6, startup: 3, range: 4, hitbox: [], knockback: 6, lasting: 6, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Storm", speed: 5, damage: 7, cost: 6, recharge: 8, startup: 5, range: 8, hitbox: [], knockback: 4, lasting: 7, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Wall", speed: 1, damage: 5, cost: 4, recharge: 7, startup: 4, range: 5, hitbox: [], knockback: 8, lasting: 8, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Wave / Explosion", speed: 6, damage: 9, cost: 5, recharge: 8, startup: 4, range: 7, hitbox: [], knockback: 9, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Weapons", speed: 7, damage: 7, cost: 3, recharge: 5, startup: 3, range: 6, hitbox: [], knockback: 6, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Creature", speed: 5, damage: 8, cost: 6, recharge: 7, startup: 4, range: 5, hitbox: [], knockback: 7, lasting: 6, isMovement: false, isContact: false, hasTarget: true }
];

export const GEOMETRY_SHAPES: Attack[] = [
	{ name: "Cube / Rhomb", speed: 5, damage: 6, cost: 3, recharge: 5, startup: 3, range: 5, hitbox: [], knockback: 5, lasting: 4, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Pyramid / Cone / Tri-Prisma", speed: 6, damage: 7, cost: 3, recharge: 5, startup: 3, range: 6, hitbox: [], knockback: 6, lasting: 3, isMovement: false, isContact: true, hasTarget: true },
	{ name: "Sphere", speed: 7, damage: 6, cost: 3, recharge: 4, startup: 2, range: 7, hitbox: [], knockback: 5, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Star", speed: 8, damage: 5, cost: 3, recharge: 4, startup: 2, range: 7, hitbox: [], knockback: 6, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Cylinder / Prism", speed: 5, damage: 7, cost: 3, recharge: 5, startup: 3, range: 6, hitbox: [], knockback: 6, lasting: 4, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Crescent", speed: 7, damage: 6, cost: 3, recharge: 4, startup: 2, range: 6, hitbox: [], knockback: 7, lasting: 3, isMovement: false, isContact: false, hasTarget: true }
];

export const CONTROL_ATTACKS: Attack[] = [
	{ name: "Steer", speed: 3, damage: 5, cost: 4, recharge: 3, startup: 6, range: 10, hitbox: [], knockback: 5, lasting: 9, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Dowse", speed: 9, damage: 0, cost: 2, recharge: 6, startup: 4, range: 7, hitbox: [], knockback: 0, lasting: 4, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Extension", speed: 8, damage: 7, cost: 5, recharge: 7, startup: 3, range: 5, hitbox: [], knockback: 7, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Energize", speed: 9, damage: 0, cost: 2, recharge: 6, startup: 4, range: 7, hitbox: [], knockback: 0, lasting: 4, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Neutralize", speed: 9, damage: 0, cost: 2, recharge: 6, startup: 4, range: 7, hitbox: [], knockback: 0, lasting: 4, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Shape", speed: 8, damage: 7, cost: 5, recharge: 7, startup: 3, range: 5, hitbox: [], knockback: 7, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Burst", speed: 8, damage: 7, cost: 5, recharge: 7, startup: 3, range: 5, hitbox: [], knockback: 7, lasting: 3, isMovement: false, isContact: false, hasTarget: true },
];

export const INFUSION_MOVES: Attack[] = [
	// Body moves
	{ name: "Punch", speed: 9, damage: 4, cost: 1, recharge: 2, startup: 1, range: 2, hitbox: [], knockback: 4, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Kick", speed: 7, damage: 6, cost: 1, recharge: 3, startup: 2, range: 3, hitbox: [], knockback: 6, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Grip", speed: 5, damage: 3, cost: 1, recharge: 4, startup: 3, range: 2, hitbox: [], knockback: 2, lasting: 4, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Uppercut", speed: 6, damage: 7, cost: 2, recharge: 4, startup: 3, range: 2, hitbox: [], knockback: 8, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Knee", speed: 7, damage: 6, cost: 1, recharge: 3, startup: 2, range: 2, hitbox: [], knockback: 5, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Tackle", speed: 5, damage: 7, cost: 2, recharge: 5, startup: 3, range: 3, hitbox: [], knockback: 9, lasting: 3, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Headbutt", speed: 6, damage: 6, cost: 2, recharge: 4, startup: 3, range: 2, hitbox: [], knockback: 7, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Crash", speed: 4, damage: 8, cost: 3, recharge: 6, startup: 4, range: 3, hitbox: [], knockback: 10, lasting: 3, isMovement: false, isContact: false, hasTarget: true },

	// Weapon moves
	{ name: "Axe", speed: 4, damage: 8, cost: 3, recharge: 7, startup: 5, range: 3, hitbox: [], knockback: 5, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Bomb", speed: 2, damage: 10, cost: 3, recharge: 10, startup: 6, range: 7, hitbox: [], knockback: 3, lasting: 4, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Boomerang", speed: 6, damage: 5, cost: 2, recharge: 6, startup: 3, range: 6, hitbox: [], knockback: 7, lasting: 5, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Bow Arrow", speed: 5, damage: 6, cost: 2, recharge: 5, startup: 4, range: 8, hitbox: [], knockback: 6, lasting: 2, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Chainsaw", speed: 3, damage: 9, cost: 3, recharge: 8, startup: 5, range: 2, hitbox: [], knockback: 4, lasting: 6, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Club", speed: 4, damage: 7, cost: 2, recharge: 6, startup: 4, range: 3, hitbox: [], knockback: 5, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Crossbow", speed: 4, damage: 7, cost: 3, recharge: 7, startup: 5, range: 8, hitbox: [], knockback: 5, lasting: 2, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Greatsword", speed: 2, damage: 10, cost: 3, recharge: 9, startup: 6, range: 4, hitbox: [], knockback: 3, lasting: 4, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Gumbai", speed: 5, damage: 4, cost: 2, recharge: 5, startup: 3, range: 5, hitbox: [], knockback: 7, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Gun", speed: 7, damage: 8, cost: 3, recharge: 6, startup: 2, range: 9, hitbox: [], knockback: 6, lasting: 1, isMovement: false, isContact: false, hasTarget: true },
	{ name: "Hammer", speed: 3, damage: 9, cost: 3, recharge: 8, startup: 6, range: 3, hitbox: [], knockback: 4, lasting: 4, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Knife", speed: 10, damage: 4, cost: 2, recharge: 3, startup: 1, range: 2, hitbox: [], knockback: 9, lasting: 2, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Kunai", speed: 8, damage: 5, cost: 2, recharge: 4, startup: 2, range: 6, hitbox: [], knockback: 7, lasting: 2, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Lance", speed: 4, damage: 7, cost: 2, recharge: 6, startup: 4, range: 7, hitbox: [], knockback: 6, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Mace", speed: 3, damage: 8, cost: 3, recharge: 7, startup: 5, range: 3, hitbox: [], knockback: 4, lasting: 4, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Scythe", speed: 5, damage: 7, cost: 2, recharge: 6, startup: 4, range: 5, hitbox: [], knockback: 5, lasting: 4, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Shield", speed: 5, damage: 3, cost: 2, recharge: 4, startup: 2, range: 2, hitbox: [], knockback: 10, lasting: 2, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Shuriken", speed: 8, damage: 4, cost: 2, recharge: 3, startup: 1, range: 7, hitbox: [], knockback: 7, lasting: 2, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Spear", speed: 5, damage: 7, cost: 2, recharge: 5, startup: 3, range: 7, hitbox: [], knockback: 6, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Spikeball", speed: 3, damage: 8, cost: 3, recharge: 7, startup: 5, range: 5, hitbox: [], knockback: 4, lasting: 4, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Staff", speed: 6, damage: 6, cost: 2, recharge: 5, startup: 3, range: 6, hitbox: [], knockback: 8, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Sword", speed: 6, damage: 7, cost: 2, recharge: 5, startup: 3, range: 5, hitbox: [], knockback: 8, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Whip", speed: 7, damage: 6, cost: 2, recharge: 5, startup: 3, range: 7, hitbox: [], knockback: 5, lasting: 3, isMovement: true, isContact: false, hasTarget: true },
	{ name: "Zanbatou", speed: 2, damage: 10, cost: 3, recharge: 10, startup: 7, range: 6, hitbox: [], knockback: 3, lasting: 4, isMovement: true, isContact: false, hasTarget: true },

	// Animal moves
	{ name: "Claw", speed: 9, damage: 6, cost: 2, recharge: 3, startup: 1, range: 2, hitbox: [], knockback: 5, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Fang", speed: 8, damage: 7, cost: 2, recharge: 4, startup: 2, range: 2, hitbox: [], knockback: 6, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Tail", speed: 7, damage: 5, cost: 2, recharge: 3, startup: 2, range: 3, hitbox: [], knockback: 7, lasting: 3, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Horn", speed: 6, damage: 8, cost: 2, recharge: 5, startup: 3, range: 3, hitbox: [], knockback: 9, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Sting", speed: 9, damage: 6, cost: 2, recharge: 3, startup: 1, range: 2, hitbox: [], knockback: 4, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Tongue", speed: 8, damage: 4, cost: 2, recharge: 4, startup: 2, range: 4, hitbox: [], knockback: 3, lasting: 3, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Beak", speed: 8, damage: 6, cost: 2, recharge: 3, startup: 2, range: 2, hitbox: [], knockback: 5, lasting: 2, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Wing", speed: 7, damage: 5, cost: 2, recharge: 3, startup: 2, range: 3, hitbox: [], knockback: 8, lasting: 3, isMovement: true, isContact: true, hasTarget: true },
	{ name: "Stomp", speed: 5, damage: 9, cost: 2, recharge: 6, startup: 4, range: 3, hitbox: [], knockback: 10, lasting: 3, isMovement: true, isContact: true, hasTarget: true }
];

// 4 Base
// Creation RT
// Punch / Kick RB
// Control / Burst / Extension LT
// 

// Non-aim
// Infusion B
// Shape X
// Summon Y
