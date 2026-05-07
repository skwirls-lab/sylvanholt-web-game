import { 
  Chord, 
  ConditionNode, 
  ComparisonRule, 
  ConditionOperator, 
  ComparisonOperator, 
  CharacterStats, 
  VariableType 
} from '../types/game';

export interface SimulationResult {
  actionTaken: {
    type: 'use_item' | 'use_ability' | 'use_skill';
    targetId: string;
  } | null;
  updatedStats: CharacterStats;
  log: string[];
}

/**
 * The ChordSimulator evaluates a set of prioritized Chords against a set of character stats.
 * It traverses the conditional logic tree to find the first "True" condition.
 */
export class ChordSimulator {
  private stats: CharacterStats;
  private logs: string[] = [];

  constructor(initialStats: CharacterStats) {
    // Deep clone stats to avoid mutating the original object during simulation
    this.stats = JSON.parse(JSON.stringify(initialStats));
  }

  /**
   * Evaluates the chords and returns the result of the first successful chord.
   */
  public simulateTurn(chords: Chord[]): SimulationResult {
    this.logs = ["Starting turn simulation..."];
    let actionTaken: Chord['action'] | null = null;

    // Sort chords by priority (lower number = higher priority)
    const sortedChords = [...chords].sort((a, b) => a.priority - b.priority);

    for (const chord of sortedChords) {
      this.logs.push(`Evaluating Chord: ${chord.name} (Priority: ${chord.priority})`);
      
      if (this.evaluateNode(chord.rootNode)) {
        this.logs.push(`Chord Success: ${chord.name} triggered!`);
        actionTaken = chord.action;
        
        // In a real implementation, we would apply the action's effect to the stats here.
        // For now, we just log that the action was triggered.
        this로.applyActionEffect(chord.action);
        break;
      } else {
        this.logs.push(`Chord Failed: ${chord.name} conditions not met.`);
      }
    }

    if (!actionTaken) {
      this.logs.push("No chords met their conditions. Character takes no action.");
    }

    return {
      actionTaken,
      updatedStats: this.stats,
      log: this.logs
    };
  }

  /**
   * Recursively evaluates a ConditionNode.
   */
  private evaluateNode(node: ConditionNode): boolean {
    if (node.type === 'comparison' && node.rule) {
      return this.evaluateRule(node.rule);
    }

    if (node.type === 'logical' && node.operator && node.children) {
      switch (node.operator) {
        case 'AND':
          return node.children.every(child => this.evaluateNode(child));
        case 'OR':
          return node.children.some(child => this.evaluateNode(child));
        case 'ELSE':
          // ELSE is tricky in a tree; usually implies if the previous sibling failed.
          // For simplicity in this implementation, we'll treat it as "if no other children are true".
          return !node.children.some(child => this.evaluateNode(child));
        default:
          return false;
      }
    }

    return false;
  }

  /**
   * Evaluates a single comparison rule (e.g., "hp < 30").
   */
  private evaluateRule(rule: ComparisonRule): boolean {
    const { variable, operator, value } = rule;
    const currentValue = this.getStatValue(variable);
    const targetValue = typeof value === 'string' ? 0 : value; // Simplified for numeric comparison

    switch (operator) {
      case '>': return currentValue > targetValue;
      case '<': return currentValue < targetValue;
      case '>=': return currentValue >= targetValue;
      case '<=': return currentValue <= targetValue;
      case '==': return currentValue === targetValue;
      case '!=': return currentValue !== targetValue;
      default: return false;
    }
  }

  /**
   * Helper to retrieve a numeric value from the stats object based on the VariableType.
   */
  private getStatValue(variable: VariableType): number {
    // We cast to any to allow dynamic access, but we know the keys are valid VariableTypes
    return (this.stats as any)[variable] ?? 0;
  }

  /**
   * Placeholder for applying the actual effects of an action (e.g., consuming a herb).
   */
  private applyActionEffect(action: Chord['action']): void {
    this.logs.push(`Executing action: ${action.type} on ${action.targetId}`);
    
    // Example: If the action is 'use_item' and the item is a 'herb', increase HP.
    if (action.type === 'use_item' && action.targetId.includes('herb')) {
      const healAmount = 20;
      this.stats.hp = Math.min(this.stats.maxHp, this.stats.hp + healAmount);
      this.logs.push(`Healed for ${healAmount} HP. New HP: ${this.stats.hp}`);
    }
  }
}
