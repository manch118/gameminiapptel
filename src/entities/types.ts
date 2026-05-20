export type GameType = 'bone_grid' | 'tavern_dice';

export type GameMode = 'bot' | 'pvp';

export interface User {
  id: number;
  username: string;
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
  coins: number;
  stars: number;
  level: number;
  xp: number;
  nextLevelXp: number;
  rating: number; // Elo or rank points
  stats: {
    wins: number;
    losses: number;
    ties: number;
    totalPlayed: number;
    winStreak: number;
  };
  equippedDiceSkin: string;
  equippedBoardSkin: string;
}

export interface Energy {
  current: number;
  max: number;
  reserve: number;
  lastRegenTime: number; // timestamp
  regenRateSec: number; // time in seconds per 1 energy point
}

export interface InventoryItem {
  id: string;
  type: 'dice_skin' | 'board_skin' | 'avatar_frame' | 'energy_refill';
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isEquipped?: boolean;
}

export interface ShopItem {
  id: string;
  type: 'dice_skin' | 'board_skin' | 'energy_refill' | 'coins_pack';
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  priceCoins?: number;
  priceStars?: number;
  bonus?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  avatarUrl?: string;
  rating: number;
  wins: number;
  level: number;
}

/* Game Specific Types */

export interface DiceSkin {
  id: string;
  name: string;
  color: string;
  dotColor: string;
  glow?: string;
  border?: string;
  icon?: string;
}

// Bone Grid (Knucklebones style)
// 3 columns per player. Each column can hold up to 3 dice.
export interface BoneGridPlayerState {
  userId: number;
  username: string;
  avatar?: string;
  columns: number[][]; // [col0: [1, 5], col1: [2, 2, 6], col2: [3]]
  columnScores: number[]; // [score0, score1, score2]
  totalScore: number;
  currentDice: number | null; // The dice rolled and waiting to be placed
  equippedSkin: string;
}

// Tavern Dice (Yacht / Farkle / Liar's Dice hybrid or Yahtzee style fantasy duel)
// Let's implement a highly engaging Fantasy Tavern Yahtzee / Dice Poker duel!
// Each player rolls 5 dice up to 3 times, locking dice, to score poker-style combinations (Full House, Five of a Kind, Tavern Straight, Dragon's Breath).
export interface TavernDiceCombo {
  name: string;
  score: number;
  description: string;
  used: boolean;
}

export interface TavernDicePlayerState {
  userId: number;
  username: string;
  avatar?: string;
  dice: { value: number; locked: boolean }[]; // 5 dice
  rollsLeft: number;
  scoreSheet: Record<string, number | null>; // e.g. { 'threes': 9, 'full_house': 25, 'dragons_breath': null }
  totalScore: number;
  equippedSkin: string;
}

export interface MatchState {
  matchId: string;
  gameType: GameType;
  gameMode: GameMode;
  status: 'waiting' | 'starting' | 'playing' | 'round_end' | 'ended';
  round: number;
  turn: number; // userId whose turn it is
  winnerId: number | null | 'tie';
  betAmount: number;
  timer: number; // seconds remaining for turn
  lastAction?: {
    userId: number;
    actionType: string;
    payload: any;
    timestamp: number;
  };
  
  // Game states
  boneGrid?: {
    player1: BoneGridPlayerState;
    player2: BoneGridPlayerState;
  };
  tavernDice?: {
    player1: TavernDicePlayerState;
    player2: TavernDicePlayerState;
  };
}

export interface GameAction {
  matchId: string;
  userId: number;
  action: 'ROLL_DICE' | 'PLACE_DICE' | 'LOCK_DICE' | 'SELECT_COMBO' | 'SURRENDER' | 'EMOTE';
  payload?: {
    column?: number; // for Bone Grid
    diceIndices?: number[]; // for Tavern Dice locking
    comboKey?: string; // for Tavern Dice scoring
    emote?: string;
  };
}
