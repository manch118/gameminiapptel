import { create } from 'zustand';
import { User, InventoryItem } from '../../entities/types';
import { soundManager } from '../../shared/audio';

interface UserState {
  user: User;
  inventory: InventoryItem[];
  hydrateFromTelegram: (profile: Pick<User, 'id' | 'username' | 'firstName' | 'lastName' | 'avatarUrl'>) => void;
  setCoins: (amount: number) => void;
  addCoins: (amount: number) => void;
  deductCoins: (amount: number) => boolean;
  addStars: (amount: number) => void;
  deductStars: (amount: number) => boolean;
  addXp: (amount: number) => void;
  updateRating: (amount: number) => void;
  equipItem: (id: string, type: 'dice_skin' | 'board_skin') => void;
  addInventoryItem: (item: InventoryItem) => void;
  recordMatchResult: (won: boolean, tied?: boolean) => void;
}

const initialUser: User = {
  id: 1010101,
  username: "TavernHero",
  firstName: "Aethelred",
  coins: 500,
  stars: 50,
  level: 3,
  xp: 340,
  nextLevelXp: 500,
  rating: 1250,
  stats: {
    wins: 14,
    losses: 6,
    ties: 2,
    totalPlayed: 22,
    winStreak: 3
  },
  equippedDiceSkin: 'dice_crimson_fire',
  equippedBoardSkin: 'board_obsidian'
};

const initialInventory: InventoryItem[] = [
  {
    id: 'dice_crimson_fire',
    type: 'dice_skin',
    name: 'Crimson Firebone',
    description: 'Forged in the deepest lava springs beneath the Dragonspire.',
    icon: '🔥',
    rarity: 'rare',
    isEquipped: true
  },
  {
    id: 'dice_bone_standard',
    type: 'dice_skin',
    name: 'Bleached Wyrmbone',
    description: 'Classic tavern dice carved from ancient leviathan ribs.',
    icon: '🦴',
    rarity: 'common',
    isEquipped: false
  },
  {
    id: 'dice_void_purple',
    type: 'dice_skin',
    name: 'Nether Rune',
    description: 'Whispers of ancient warlocks pulse within the dots.',
    icon: '🔮',
    rarity: 'epic',
    isEquipped: false
  },
  {
    id: 'board_obsidian',
    type: 'board_skin',
    name: 'Obsidian Hearth',
    description: 'A robust dark stone slab impervious to magical outbursts.',
    icon: '🪨',
    rarity: 'rare',
    isEquipped: true
  },
  {
    id: 'board_oak',
    type: 'board_skin',
    name: 'Stout Oak',
    description: 'Polished wooden table stained with centuries of grog.',
    icon: '🪵',
    rarity: 'common',
    isEquipped: false
  }
];

export const useUserStore = create<UserState>((set, get) => ({
  user: initialUser,
  inventory: initialInventory,

  hydrateFromTelegram: (profile) => {
    set((state) => ({
      user: {
        ...state.user,
        id: profile.id,
        username: profile.username,
        firstName: profile.firstName,
        lastName: profile.lastName,
        avatarUrl: profile.avatarUrl
      }
    }));
  },

  setCoins: (amount) => set((state) => ({ user: { ...state.user, coins: Math.max(0, amount) } })),

  addCoins: (amount) => {
    soundManager.playCoinSound();
    set((state) => ({ user: { ...state.user, coins: state.user.coins + amount } }));
  },

  deductCoins: (amount) => {
    const { user } = get();
    if (user.coins >= amount) {
      set((state) => ({ user: { ...state.user, coins: state.user.coins - amount } }));
      return true;
    }
    return false;
  },

  addStars: (amount) => {
    soundManager.playCoinSound();
    set((state) => ({ user: { ...state.user, stars: state.user.stars + amount } }));
  },

  deductStars: (amount) => {
    const { user } = get();
    if (user.stars >= amount) {
      set((state) => ({ user: { ...state.user, stars: state.user.stars - amount } }));
      return true;
    }
    return false;
  },

  addXp: (amount) => {
    set((state) => {
      let newXp = state.user.xp + amount;
      let newLevel = state.user.level;
      let nextXp = state.user.nextLevelXp;

      if (newXp >= nextXp) {
        newXp -= nextXp;
        newLevel += 1;
        nextXp = Math.floor(nextXp * 1.5);
      }

      return {
        user: {
          ...state.user,
          level: newLevel,
          xp: newXp,
          nextLevelXp: nextXp
        }
      };
    });
  },

  updateRating: (amount) => {
    set((state) => ({
      user: { ...state.user, rating: Math.max(500, state.user.rating + amount) }
    }));
  },

  equipItem: (id, type) => {
    set((state) => {
      const updatedInv = state.inventory.map((item) => {
        if (item.type === type) {
          return { ...item, isEquipped: item.id === id };
        }
        return item;
      });

      const updatedUser = { ...state.user };
      if (type === 'dice_skin') updatedUser.equippedDiceSkin = id;
      if (type === 'board_skin') updatedUser.equippedBoardSkin = id;

      return {
        inventory: updatedInv,
        user: updatedUser
      };
    });
  },

  addInventoryItem: (item) => {
    set((state) => {
      if (state.inventory.some((i) => i.id === item.id)) return state;
      return { inventory: [...state.inventory, item] };
    });
  },

  recordMatchResult: (won, tied) => {
    set((state) => {
      const stats = { ...state.user.stats };
      stats.totalPlayed += 1;
      if (won) {
        stats.wins += 1;
        stats.winStreak += 1;
      } else if (tied) {
        stats.ties += 1;
        stats.winStreak = 0;
      } else {
        stats.losses += 1;
        stats.winStreak = 0;
      }
      return { user: { ...state.user, stats } };
    });
  }
}));
