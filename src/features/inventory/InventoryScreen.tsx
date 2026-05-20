import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Shield } from 'lucide-react';
import { useUserStore } from '../stores/useUserStore';
import { Button } from '../../shared/components/Button';
import { cn } from '../../utils/cn';

type InvFilter = 'dice_skin' | 'board_skin';

export const InventoryScreen: React.FC = () => {
  const { t } = useTranslation();
  const { user, inventory, equipItem } = useUserStore();
  const [filter, setFilter] = useState<InvFilter>('dice_skin');

  const filteredItems = inventory.filter((item) => item.type === filter);

  return (
    <div className="flex flex-col gap-6 pb-24 px-2">
      <div className="text-center mt-2">
        <h2 className="text-3xl font-cinzel font-black gold-gradient tracking-wide mb-1">
          {t('inventory_title')}
        </h2>
        <p className="text-xs text-amber-200/70 max-w-sm mx-auto">
          Equip rare skins and inspect your mystical relics
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between bg-stone-950/80 p-1 rounded-2xl border border-amber-900/60 shadow-xl max-w-xs mx-auto w-full">
        <button
          onClick={() => setFilter('dice_skin')}
          className={cn(
            "py-2 px-4 rounded-xl text-xs font-cinzel font-bold transition-all flex-1 text-center select-none",
            filter === 'dice_skin' ? "bg-amber-600 text-stone-950 shadow-lg glow-amber" : "text-amber-200/60 hover:text-amber-200"
          )}
        >
          🎲 {t('tab_dice')}
        </button>
        <button
          onClick={() => setFilter('board_skin')}
          className={cn(
            "py-2 px-4 rounded-xl text-xs font-cinzel font-bold transition-all flex-1 text-center select-none",
            filter === 'board_skin' ? "bg-amber-600 text-stone-950 shadow-lg glow-amber" : "text-amber-200/60 hover:text-amber-200"
          )}
        >
          🪵 {t('tab_boards')}
        </button>
      </div>

      {/* Items list */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12 bg-stone-950/40 rounded-3xl border border-dashed border-amber-900/40 p-6">
          <p className="text-sm text-amber-200/60">{t('inventory_empty')}</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredItems.map((item) => {
            const isEquipped = user.equippedDiceSkin === item.id || user.equippedBoardSkin === item.id;

            return (
              <div
                key={item.id}
                className="tavern-card tavern-border rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-stone-950/90 border-2 border-amber-500/50 flex items-center justify-center text-4xl shadow-inner">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-cinzel font-extrabold text-amber-100 flex items-center gap-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-amber-200/80 leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-amber-900/40">
                  {isEquipped ? (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/40 px-4 py-2 rounded-xl">
                      <CheckCircle2 size={16} />
                      <span>{t('equipped')}</span>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      className="px-6"
                      onClick={() => equipItem(item.id, filter)}
                    >
                      <Shield size={14} />
                      <span>{t('equip')}</span>
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
