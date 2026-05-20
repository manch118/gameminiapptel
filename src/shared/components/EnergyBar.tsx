import React, { useEffect, useState } from 'react';
import { Zap, Plus, FlaskConical } from 'lucide-react';
import { useEnergyStore } from '../../features/stores/useEnergyStore';
import { useShopStore } from '../../features/stores/useShopStore';
import { Modal } from './Modal';
import { Button } from './Button';
import { useTranslation } from 'react-i18next';

export const EnergyBar: React.FC = () => {
  const { t } = useTranslation();
  const { energy, tickRegen } = useEnergyStore();
  const { items, buyItem } = useShopStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [timerText, setTimerText] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      tickRegen();

      if (energy.current < energy.max) {
        const now = Date.now();
        const nextTick = energy.lastRegenTime + energy.regenRateSec * 1000;
        const remaining = Math.max(0, Math.floor((nextTick - now) / 1000));
        setTimerText(`${remaining}s`);
      } else {
        setTimerText('MAX');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [energy.current, energy.max, energy.lastRegenTime, energy.regenRateSec, tickRegen]);

  const elixirs = items.filter((item) => item.type === 'energy_refill');

  return (
    <>
      <div 
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 bg-stone-900/90 border border-amber-500/40 rounded-full px-3.5 py-1.5 shadow-lg shadow-amber-900/20 cursor-pointer hover:border-amber-400 transition-all"
      >
        <div className="relative flex items-center justify-center bg-amber-500 rounded-full p-1 shadow-md glow-amber">
          <Zap size={14} className="text-amber-950 fill-amber-950" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 font-bold text-sm text-amber-100">
            <span>{energy.current}</span>
            <span className="text-xs text-amber-500 font-normal">/ {energy.max}</span>
          </div>
          {energy.reserve > 0 && (
            <div className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
              <FlaskConical size={10} />
              <span>+{energy.reserve} reserve</span>
            </div>
          )}
        </div>
        <div className="text-[10px] bg-amber-950/80 text-amber-300 font-mono px-1.5 py-0.5 rounded border border-amber-800/60 ml-1">
          {timerText}
        </div>
        <div className="bg-amber-600 hover:bg-amber-500 text-amber-950 rounded-full p-0.5 transition-colors">
          <Plus size={14} strokeWidth={3} />
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={t('energy_reserve') || "Energy Elixirs"}>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-amber-200/80 leading-relaxed">
            {t('energy_desc') || "Free energy replenishes over time. Reserve elixirs are stored in your vault and activate automatically when your free energy runs out during matches!"}
          </p>

          <div className="bg-stone-950/80 border border-amber-900/60 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-amber-500/20 p-2.5 rounded-lg border border-amber-500/40">
                <Zap className="text-amber-400" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-amber-100">{t('energy_free') || "Free Energy"}</h4>
                <p className="text-xs text-amber-400 font-mono">{energy.current} / {energy.max} ({timerText})</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-amber-400 block">Regen</span>
              <span className="text-xs font-mono">+1 / {energy.regenRateSec}s</span>
            </div>
          </div>

          <div className="bg-stone-950/80 border border-purple-900/60 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500/20 p-2.5 rounded-lg border border-purple-500/40">
                <FlaskConical className="text-purple-400" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-purple-100">{t('energy_reserve') || "Reserve Flasks"}</h4>
                <p className="text-xs text-purple-300">{energy.reserve} points available</p>
              </div>
            </div>
          </div>

          <h4 className="font-cinzel font-bold text-amber-400 mt-2">Acquire Elixirs</h4>
          <div className="grid gap-3">
            {elixirs.map((item) => (
              <div key={item.id} className="bg-stone-900/80 border border-amber-900/40 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-amber-500/60 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{item.icon}</span>
                  <div>
                    <div className="font-bold text-sm text-amber-100">{item.name}</div>
                    <div className="text-xs text-amber-400/80">{item.description}</div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 min-w-[90px]">
                  {item.priceCoins && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => { buyItem(item.id, 'coins'); setModalOpen(false); }}
                    >
                      {item.priceCoins} 🪙
                    </Button>
                  )}
                  {item.priceStars && (
                    <Button
                      size="sm"
                      variant="gold"
                      onClick={() => { buyItem(item.id, 'stars'); setModalOpen(false); }}
                    >
                      {item.priceStars} ⭐
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};
