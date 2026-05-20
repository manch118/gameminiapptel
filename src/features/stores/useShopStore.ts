import { create } from 'zustand';
import { ShopItem } from '../../entities/types';
import { useUserStore } from './useUserStore';
import { useEnergyStore } from './useEnergyStore';

interface ShopState {
  items: ShopItem[];
  buyItem: (itemId: string, currency: 'coins' | 'stars') => { success: boolean; message?: string };
}

const shopCatalog: ShopItem[] = [
  {
    id: 'dice_dragon_gold',
    type: 'dice_skin',
    name: 'Golden Sovereign',
    description: 'Forged from ancient dwarven bullion. Shimmers with royal authority.',
    icon: '👑',
    rarity: 'legendary',
    priceStars: 150,
    priceCoins: 3000
  },
  {
    id: 'dice_emerald_serpent',
    type: 'dice_skin',
    name: 'Emerald Viper',
    description: 'Carved from jade scales of the great swamp basilisk.',
    icon: '🐍',
    rarity: 'epic',
    priceStars: 75,
    priceCoins: 1500
  },
  {
    id: 'board_runic_gold',
    type: 'board_skin',
    name: 'Runic Altar',
    description: 'Glowing Norse runes etch across ancient petrified mahogany.',
    icon: '⚜️',
    rarity: 'legendary',
    priceStars: 200,
    priceCoins: 4000
  },
  {
    id: 'energy_elixir_minor',
    type: 'energy_refill',
    name: 'Flask of Vitality (+50 Energy)',
    description: 'Instantly grants 50 reserve energy points for prolonged duels.',
    icon: '🧪',
    rarity: 'common',
    priceCoins: 300,
    priceStars: 15,
    bonus: '+50 Energy'
  },
  {
    id: 'energy_elixir_major',
    type: 'energy_refill',
    name: "Chalice of Titan's Vigor (+200 Energy)",
    description: 'Overflowing with celestial mead. Grants 200 reserve energy.',
    icon: '🏺',
    rarity: 'epic',
    priceCoins: 1000,
    priceStars: 50,
    bonus: '+200 Energy'
  },
  {
    id: 'coins_pouch_small',
    type: 'coins_pack',
    name: 'Pouch of Gold (+1,000 🪙)',
    description: 'A modest leather pouch rattling with gleaming coins.',
    icon: '💰',
    rarity: 'common',
    priceStars: 25,
    bonus: '+1000 Coins'
  },
  {
    id: 'coins_chest_large',
    type: 'coins_pack',
    name: "King's Coffer (+5,000 🪙)",
    description: 'A heavy iron-bound chest brimming with untold treasure.',
    icon: '🪙',
    rarity: 'rare',
    priceStars: 100,
    bonus: '+5000 Coins'
  }
];

export const useShopStore = create<ShopState>(() => ({
  items: shopCatalog,

  buyItem: (itemId, currency) => {
    const item = shopCatalog.find((i) => i.id === itemId);
    if (!item) return { success: false, message: "Item not found in catalog" };

    const userStore = useUserStore.getState();
    const energyStore = useEnergyStore.getState();

    const price = currency === 'coins' ? item.priceCoins : item.priceStars;
    if (price === undefined) return { success: false, message: `Cannot purchase with ${currency}` };

    if (currency === 'coins') {
      const success = userStore.deductCoins(price);
      if (!success) return { success: false, message: "Not enough Gold Coins!" };
    } else {
      const success = userStore.deductStars(price);
      if (!success) return { success: false, message: "Not enough Telegram Stars!" };
    }

    if (item.type === 'coins_pack') {
      const bonusCoins = item.id === 'coins_pouch_small' ? 1000 : 5000;
      userStore.addCoins(bonusCoins);
    } else if (item.type === 'energy_refill') {
      const bonusEnergy = item.id === 'energy_elixir_minor' ? 50 : 200;
      energyStore.addReserve(bonusEnergy);
    } else if (item.type === 'dice_skin' || item.type === 'board_skin') {
      userStore.addInventoryItem({
        id: item.id,
        type: item.type,
        name: item.name,
        description: item.description,
        icon: item.icon,
        rarity: item.rarity,
        isEquipped: false
      });
    }

    return { success: true, message: `Acquired ${item.name}!` };
  }
}));
