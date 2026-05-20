import { create } from 'zustand';
import { MatchState, GameType, GameMode, BoneGridPlayerState } from '../../entities/types';
import { useUserStore } from './useUserStore';
import { soundManager } from '../../shared/audio';

interface MatchStoreState {
  match: MatchState | null;
  startMatch: (gameType: GameType, gameMode: GameMode) => void;
  surrender: () => void;
  
  // Bone Grid Actions
  rollBoneGridDice: () => void;
  placeBoneGridDice: (columnIndex: number) => void;

  // Tavern Dice Actions
  rollTavernDice: () => void;
  toggleLockTavernDice: (index: number) => void;
  scoreTavernCombo: (comboKey: string) => void;

  // Matchmaking / Realtime
  triggerBotMove: () => void;
  resetMatch: () => void;
}

// Helpers for Bone Grid scoring
const calculateColumnScore = (column: number[]): number => {
  const counts: Record<number, number> = {};
  column.forEach((val) => {
    counts[val] = (counts[val] || 0) + 1;
  });

  let score = 0;
  Object.entries(counts).forEach(([valStr, count]) => {
    const val = parseInt(valStr, 10);
    score += (val * count) * count; // multiply total value of matched numbers by the count
  });
  return score;
};

const updateBoneGridScores = (player: BoneGridPlayerState): BoneGridPlayerState => {
  const columnScores = player.columns.map(calculateColumnScore);
  const totalScore = columnScores.reduce((a, b) => a + b, 0);
  return { ...player, columnScores, totalScore };
};

// Helpers for Tavern Dice scoring
const calculateTavernComboScore = (dice: number[], comboKey: string): number => {
  const counts: Record<number, number> = {};
  dice.forEach((d) => { counts[d] = (counts[d] || 0) + 1; });
  const sum = dice.reduce((a, b) => a + b, 0);

  switch (comboKey) {
    case 'ones': return (counts[1] || 0) * 1;
    case 'twos': return (counts[2] || 0) * 2;
    case 'threes': return (counts[3] || 0) * 3;
    case 'fours': return (counts[4] || 0) * 4;
    case 'fives': return (counts[5] || 0) * 5;
    case 'sixes': return (counts[6] || 0) * 6;
    case 'three_kind': return Object.values(counts).some(c => c >= 3) ? sum : 0;
    case 'four_kind': return Object.values(counts).some(c => c >= 4) ? sum : 0;
    case 'full_house': {
      const vals = Object.values(counts);
      return (vals.includes(3) && vals.includes(2)) ? 25 : 0;
    }
    case 'small_straight': {
      const u = Array.from(new Set(dice)).sort();
      const s = u.join('');
      return (s.includes('1234') || s.includes('2345') || s.includes('3456')) ? 30 : 0;
    }
    case 'large_straight': {
      const u = Array.from(new Set(dice)).sort();
      const s = u.join('');
      return (s === '12345' || s === '23456') ? 40 : 0;
    }
    case 'five_kind': return Object.values(counts).some(c => c === 5) ? 50 : 0;
    case 'chance': return sum;
    default: return 0;
  }
};

const initialTavernScoreSheet = (): Record<string, number | null> => ({
  ones: null, twos: null, threes: null, fours: null, fives: null, sixes: null,
  three_kind: null, four_kind: null, full_house: null,
  small_straight: null, large_straight: null, five_kind: null, chance: null
});

export const useMatchStore = create<MatchStoreState>((set, get) => ({
  match: null,

  startMatch: (gameType, gameMode) => {
    const userStore = useUserStore.getState();
    const { user } = userStore;

    const botId = 999999;
    const isPvp = gameMode === 'pvp';

    const newMatch: MatchState = {
      matchId: `match_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      gameType,
      gameMode,
      status: isPvp ? 'waiting' : 'playing',
      round: 1,
      turn: user.id, // Player starts first
      winnerId: null,
      betAmount: 15,
      timer: 30
    };

    if (gameType === 'bone_grid') {
      newMatch.boneGrid = {
        player1: {
          userId: user.id,
          username: user.username,
          avatar: user.avatarUrl,
          columns: [[], [], []],
          columnScores: [0, 0, 0],
          totalScore: 0,
          currentDice: null,
          equippedSkin: user.equippedDiceSkin
        },
        player2: {
          userId: isPvp ? 202020 : botId,
          username: isPvp ? "ShadowChallenger" : "Tavern Automaton",
          columns: [[], [], []],
          columnScores: [0, 0, 0],
          totalScore: 0,
          currentDice: null,
          equippedSkin: 'dice_bone_standard'
        }
      };
    } else {
      newMatch.tavernDice = {
        player1: {
          userId: user.id,
          username: user.username,
          avatar: user.avatarUrl,
          dice: Array.from({ length: 5 }, () => ({ value: Math.floor(Math.random() * 6) + 1, locked: false })),
          rollsLeft: 3,
          scoreSheet: initialTavernScoreSheet(),
          totalScore: 0,
          equippedSkin: user.equippedDiceSkin
        },
        player2: {
          userId: isPvp ? 202020 : botId,
          username: isPvp ? "RunicRival" : "Tavern Automaton",
          dice: Array.from({ length: 5 }, () => ({ value: Math.floor(Math.random() * 6) + 1, locked: false })),
          rollsLeft: 3,
          scoreSheet: initialTavernScoreSheet(),
          totalScore: 0,
          equippedSkin: 'dice_bone_standard'
        }
      };
    }

    set({ match: newMatch });

    if (isPvp) {
      setTimeout(() => {
        set((state) => {
          if (!state.match) return state;
          return { match: { ...state.match, status: 'playing' } };
        });
      }, 2000);
    }
  },

  surrender: () => {
    const userStore = useUserStore.getState();
    soundManager.playDefeat();
    userStore.recordMatchResult(false);
    set((state) => {
      if (!state.match) return state;
      return { match: { ...state.match, status: 'ended', winnerId: 999999 } };
    });
  },

  rollBoneGridDice: () => {
    soundManager.playDiceRoll();
    set((state) => {
      if (!state.match || !state.match.boneGrid) return state;
      const isP1Turn = state.match.turn === useUserStore.getState().user.id;
      const val = Math.floor(Math.random() * 6) + 1;

      const bg = { ...state.match.boneGrid };
      if (isP1Turn) {
        bg.player1 = { ...bg.player1, currentDice: val };
      } else {
        bg.player2 = { ...bg.player2, currentDice: val };
      }

      return { match: { ...state.match, boneGrid: bg } };
    });
  },

  placeBoneGridDice: (columnIndex) => {
    soundManager.playDicePlace();
    const userStore = useUserStore.getState();

    set((state) => {
      if (!state.match || !state.match.boneGrid) return state;
      const isP1Turn = state.match.turn === userStore.user.id;
      
      let p1 = { ...state.match.boneGrid.player1 };
      let p2 = { ...state.match.boneGrid.player2 };

      const activePlayer = isP1Turn ? p1 : p2;
      const opponentPlayer = isP1Turn ? p2 : p1;

      if (activePlayer.currentDice === null) return state;
      if (activePlayer.columns[columnIndex].length >= 3) return state; // Column is full

      const placedValue = activePlayer.currentDice;
      activePlayer.columns[columnIndex].push(placedValue);
      activePlayer.currentDice = null;

      // Opponent clearing mechanic
      const opponentColumn = opponentPlayer.columns[columnIndex];
      const initialOppCount = opponentColumn.length;
      opponentPlayer.columns[columnIndex] = opponentColumn.filter((val) => val !== placedValue);
      
      if (opponentPlayer.columns[columnIndex].length < initialOppCount) {
        soundManager.playDiceDestroy();
      }

      // Update scores
      const updatedP1 = updateBoneGridScores(isP1Turn ? activePlayer : opponentPlayer);
      const updatedP2 = updateBoneGridScores(isP1Turn ? opponentPlayer : activePlayer);

      // Check if game ended (any player has 9 dice placed)
      const p1Full = updatedP1.columns.every((col) => col.length === 3);
      const p2Full = updatedP2.columns.every((col) => col.length === 3);

      if (p1Full || p2Full) {
        let winner: number | 'tie' = 'tie';
        if (updatedP1.totalScore > updatedP2.totalScore) winner = updatedP1.userId;
        else if (updatedP2.totalScore > updatedP1.totalScore) winner = updatedP2.userId;

        if (winner === userStore.user.id) {
          soundManager.playVictory();
          userStore.addCoins(100);
          userStore.addXp(50);
          userStore.updateRating(25);
          userStore.recordMatchResult(true);
        } else if (winner === 'tie') {
          userStore.addCoins(25);
          userStore.addXp(10);
          userStore.recordMatchResult(false, true);
        } else {
          soundManager.playDefeat();
          userStore.updateRating(-15);
          userStore.recordMatchResult(false);
        }

        return {
          match: {
            ...state.match,
            status: 'ended',
            winnerId: winner,
            boneGrid: { player1: updatedP1, player2: updatedP2 }
          }
        };
      }

      const nextTurn = isP1Turn ? updatedP2.userId : updatedP1.userId;

      return {
        match: {
          ...state.match,
          turn: nextTurn,
          boneGrid: { player1: updatedP1, player2: updatedP2 }
        }
      };
    });

    const { match } = get();
    if (match && match.status === 'playing' && match.turn !== userStore.user.id) {
      setTimeout(() => get().triggerBotMove(), 1200);
    }
  },

  rollTavernDice: () => {
    soundManager.playDiceRoll();
    const userStore = useUserStore.getState();

    set((state) => {
      if (!state.match || !state.match.tavernDice) return state;
      const isP1Turn = state.match.turn === userStore.user.id;
      const td = { ...state.match.tavernDice };

      const activePlayer = isP1Turn ? { ...td.player1 } : { ...td.player2 };
      if (activePlayer.rollsLeft <= 0) return state;

      activePlayer.dice = activePlayer.dice.map((d) => 
        d.locked ? d : { value: Math.floor(Math.random() * 6) + 1, locked: false }
      );
      activePlayer.rollsLeft -= 1;

      if (isP1Turn) td.player1 = activePlayer;
      else td.player2 = activePlayer;

      return { match: { ...state.match, tavernDice: td } };
    });
  },

  toggleLockTavernDice: (index) => {
    soundManager.playClick();
    const userStore = useUserStore.getState();

    set((state) => {
      if (!state.match || !state.match.tavernDice || state.match.turn !== userStore.user.id) return state;
      const td = { ...state.match.tavernDice };
      const p1 = { ...td.player1 };
      
      if (p1.rollsLeft === 3) return state; // Haven't rolled yet

      p1.dice[index].locked = !p1.dice[index].locked;
      td.player1 = p1;
      return { match: { ...state.match, tavernDice: td } };
    });
  },

  scoreTavernCombo: (comboKey) => {
    soundManager.playDicePlace();
    const userStore = useUserStore.getState();

    set((state) => {
      if (!state.match || !state.match.tavernDice) return state;
      const isP1Turn = state.match.turn === userStore.user.id;
      const td = { ...state.match.tavernDice };

      let p1 = { ...td.player1 };
      let p2 = { ...td.player2 };

      const activePlayer = isP1Turn ? p1 : p2;
      const diceValues = activePlayer.dice.map((d) => d.value);
      const score = calculateTavernComboScore(diceValues, comboKey);

      activePlayer.scoreSheet[comboKey] = score;
      activePlayer.totalScore = Object.values(activePlayer.scoreSheet).reduce((acc: number, s) => acc + (s || 0), 0);

      activePlayer.rollsLeft = 3;
      activePlayer.dice = activePlayer.dice.map(() => ({ value: Math.floor(Math.random() * 6) + 1, locked: false }));

      if (isP1Turn) p1 = activePlayer;
      else p2 = activePlayer;

      const p1Finished = Object.values(p1.scoreSheet).every((s) => s !== null);
      const p2Finished = Object.values(p2.scoreSheet).every((s) => s !== null);

      if (p1Finished && p2Finished) {
        let winner: number | 'tie' = 'tie';
        if (p1.totalScore > p2.totalScore) winner = p1.userId;
        else if (p2.totalScore > p1.totalScore) winner = p2.userId;

        if (winner === userStore.user.id) {
          soundManager.playVictory();
          userStore.addCoins(150);
          userStore.addXp(75);
          userStore.updateRating(30);
          userStore.recordMatchResult(true);
        } else if (winner === 'tie') {
          userStore.addCoins(30);
          userStore.addXp(15);
          userStore.recordMatchResult(false, true);
        } else {
          soundManager.playDefeat();
          userStore.updateRating(-20);
          userStore.recordMatchResult(false);
        }

        return {
          match: {
            ...state.match,
            status: 'ended',
            winnerId: winner,
            tavernDice: { player1: p1, player2: p2 }
          }
        };
      }

      const nextTurn = isP1Turn ? p2.userId : p1.userId;

      return {
        match: {
          ...state.match,
          turn: nextTurn,
          tavernDice: { player1: p1, player2: p2 }
        }
      };
    });

    const { match } = get();
    if (match && match.status === 'playing' && match.turn !== userStore.user.id) {
      setTimeout(() => get().triggerBotMove(), 1200);
    }
  },

  triggerBotMove: () => {
    const { match } = get();
    if (!match || match.status !== 'playing') return;

    if (match.gameType === 'bone_grid' && match.boneGrid) {
      get().rollBoneGridDice();

      setTimeout(() => {
        const state = get().match;
        if (!state || !state.boneGrid) return;
        const bot = state.boneGrid.player2;
        const p1 = state.boneGrid.player1;

        if (bot.currentDice === null) return;
        const botVal = bot.currentDice;

        let targetCol = -1;
        
        for (let col = 0; col < 3; col++) {
          if (bot.columns[col].length < 3 && p1.columns[col].includes(botVal)) {
            targetCol = col;
            break;
          }
        }

        if (targetCol === -1) {
          for (let col = 0; col < 3; col++) {
            if (bot.columns[col].length < 3 && bot.columns[col].includes(botVal)) {
              targetCol = col;
              break;
            }
          }
        }

        if (targetCol === -1) {
          const availableCols = [0, 1, 2].filter((col) => bot.columns[col].length < 3);
          if (availableCols.length > 0) {
            targetCol = availableCols[Math.floor(Math.random() * availableCols.length)];
          }
        }

        if (targetCol !== -1) {
          get().placeBoneGridDice(targetCol);
        }
      }, 1000);
    } else if (match.gameType === 'tavern_dice' && match.tavernDice) {
      get().rollTavernDice();

      setTimeout(() => {
        const state = get().match;
        if (!state || !state.tavernDice) return;
        const bot = state.tavernDice.player2;

        const openKeys = Object.entries(bot.scoreSheet)
          .filter(([_, value]) => value === null)
          .map(([key]) => key);

        if (openKeys.length === 0) return;

        const diceVals = bot.dice.map((d) => d.value);
        let bestKey = openKeys[0];
        let maxPts = -1;

        openKeys.forEach((key) => {
          const pts = calculateTavernComboScore(diceVals, key);
          if (pts > maxPts) {
            maxPts = pts;
            bestKey = key;
          }
        });

        get().scoreTavernCombo(bestKey);
      }, 1200);
    }
  },

  resetMatch: () => set({ match: null })
}));
