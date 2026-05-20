import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkles, CheckCircle2, Crown, Shield } from 'lucide-react';
import { useShopStore } from '../stores/useShopStore';
import { useUserStore } from '../stores/useUserStore';
import { Button } from '../../shared/components/Button';
import { cn } from '../../utils/cn';

type ShopTab = 'dice_skin' | 'board_skin' | 'energy_refill' | 'coins_pack';

export const ShopScreen: React.FC = () => {
  const { t } = useTranslation();
  const { items, buyItem } = useShopStore();
  const { user, inventory, equipItem } = useUserStore();
  const [activeTab, setActiveTab] = useState<ShopTab>('dice_skin');

  const filteredItems = items.filter((item) => item.type === activeTab);

  const isItemOwned = (id: string) => inventory.some((inv) => inv.id === id);
  const isItemEquipped = (id: string) => user.equippedDiceSkin === id || user.equippedBoardSkin === id;

  const tabs: { id: ShopTab; labelKey: string; icon: string }[] = [
    { id: 'dice_skin', labelKey: 'tab_dice', icon: '🎲' },
    { id: 'board_skin', labelKey: 'tab_boards', icon: '🪵' },
    { id: 'energy_refill', labelKey: 'tab_energy', icon: '🧪' },
    { id: 'coins_pack', labelKey: 'tab_coins', icon: '💰' },
  ];

  const handleBuy = (itemId: string, currency: 'coins' | 'stars') => {
    const res = buyItem(itemId, currency);
    if (res.success) {
      alert(res.message);
    } else {
      alert(res.message || "Purchase failed.");
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-24 px-2">
      <div className="text-center mt-2">
        <h2 className="text-3xl font-cinzel font-black gold-gradient tracking-wide mb-1">
          {t('shop_title')}
        </h2>
        <p className="text-xs text-amber-200/70 max-w-sm mx-auto">
          {t('shop_subtitle')}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between bg-stone-950/80 p-1 rounded-2xl border border-amber-900/60 shadow-xl">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-cinzel font-bold transition-all flex-1 select-none",
                isActive ? "bg-gradient-to-r from-amber-600 to-amber-900 text-amber-100 shadow-lg glow-amber" : "text-amber-200/60 hover:text-amber-200"
              )}
            >
              <span>{tab.icon}</span>
              <span>{t(tab.labelKey)}</span>
            </button>
          );
        })}
      </div>

      {/* Item List */}
      <div className="grid gap-4">
        {filteredItems.map((item) => {
          const owned = isItemOwned(item.id);
          const equipped = isItemEquipped(item.id);

          return (
            <div
              key={item.id}
              className="tavern-card tavern-border rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden group shadow-xl"
            >
              {item.rarity === 'legendary' && (
                <div className="absolute top-0 right-0 bg-yellow-500 text-stone-950 text-[9px] font-black uppercase px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1">
                  <Crown size={10} />
                  <span>Legendary</span>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-stone-950/90 border-2 border-amber-500/50 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="flex-1 pr-12">
                  <h3 className="text-lg font-cinzel font-extrabold text-amber-100 flex items-center gap-2">
                    {item.name}
                  </h3>
                  <p className="text-xs text-amber-200/80 leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-amber-900/40">
                {owned ? (
                  equipped ? (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/40 px-4 py-2 rounded-xl">
                      <CheckCircle2 size={16} />
                      <span>{t('equipped')}</span>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      className="px-6"
                      onClick={() => equipItem(item.id, activeTab === 'dice_skin' ? 'dice_skin' : 'board_skin')}
                    >
                      <Shield size={14} />
                      <span>{t('equip')}</span>
                    </Button>
                  )
                ) : (
                  <>
                    {item.priceCoins && (
                      <Button variant="secondary" size="sm" onClick={() => handleBuy(item.id, 'coins')}>
                        {item.priceCoins} 🪙
                      </Button>
                    )}
                    {item.priceStars && (
                      <Button variant="gold" size="sm" onClick={() => handleBuy(item.id, 'stars')}>
                        <Sparkles size={14} />
                        <span>{item.priceStars} ⭐</span>
                      </Button>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
