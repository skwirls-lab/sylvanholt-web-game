/**
 * Sylvanholt Game Types
 * Defines the core data structures for the Chord-based combat engine and character progression.
 */

export type ConditionOperator = 'AND' | 'OR' | 'ELSE';
export type ComparisonOperator = '>' | '<' | '==' | '!=' | '>=' | '<=';

export type VariableType = 
  | 'hp' 
  | 'energy' 
  | 'stamina' 
  | 'agility' 
  | 'string'
  | 'strength' 
  | 'intelligence' 
  | 'resilience' 
  | 'strain' 
  | 'decay';

export type Tribe = 'Skwirls' | 'Mycen' | 'Bavars' | 'Shrygs' | 'Veylin' | 'Ratkyn';
export type Alignment = 'Harmonic' | 'Dissonant';
export type ClassRole = 'Healer' | 'Defender' | 'BurstDPS' | 'CC' | 'Summoner';

/**
 * Represents a single logical comparison within a Chord.
 * Example: "hp < 30"
 */
export interface ComparisonRule {
  variable: VariableType;
  operator: ComparisonOperator;
  value: number | string;
}

/**
 * A single node in the conditional logic tree.
 */
export interface ConditionNode {
  type: 'comparison' | 'logical';
  operator?: ConditionOperator;
  rule?: ComparisonRule;
  children?: ConditionNode[];
}

/**
 * A "Chord" is a prioritized list of conditional rules that the 
 * combat engine evaluates during a turn.
 */
export interface Chord {
  id: string;
  name: string;
  description: string;
  priority: number;
  rootNode: ConditionNode;
  action: {
    type: 'use_item' | 'use_ability' | 'use_skill';
    targetId: string; // ID of the item, ability, or skill
  };
  slotsUsed: number; // How many "notes" this chord occupies
}

export interface CharacterStats {
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  stamina: number;
  maxStamina: number;
  agility: number;
  strength: number;
  intelligence: number;
  resilience: number;
  strain: number;
  maxStrain: number;
  decay: number;
}

export interface PlayerProfile {
  uid: string;
  displayName: string;
  tribe: Tribe;
  alignment: Alignment;
  classRole: ClassRole;
  stats: CharacterStats;
  unlockedChords: string[]; // Array of Chord IDs
  unlockedVariables: VariableType[];
  inventory: string[]; // Array of Item IDs
  equippedItems: Record<string, string>; // Slot -> ItemID
  lastActive: number;
  isPvPEnabled: boolean;
  currentHub: string;
}

export interface BattleLog {
  id: string;
  participants: string[]; // Array of Player UIDs
  winnerId: string;
  timestamp: number;
  logEntries: string[];
  lootEarned?: string[]; // Array of Item IDs
}

export interface Item {
  id: string;
  name: string;
  type: 'consumable' | 'equipment' | 'relic';
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Heir' | 'Legendary';
  description: string;
  statsModifier?: Partial<Partial<CharacterStats, keyof CharacterStats>>;
}
