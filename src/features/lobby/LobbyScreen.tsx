import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bot, Swords, Sparkles } from 'lucide-react';
import { useMatchStore } from '../stores/useMatchStore';
import { useEnergyStore } from '../stores/useEnergyStore';
import { Button } from '../../shared/components/Button';
import { GameType, GameMode } from '../../entities/types';
import { soundManager } from '../../shared/audio';

export const LobbyScreen: React.FC = () => {
  const { t } = useTranslation();
  const { startMatch } = useMatchStore();
  const { consumeEnergy } = useEnergyStore();

  const handleStart = (gameType: GameType, mode: GameMode) => {
    const success = consumeEnergy(15);
    if (!success) {
      soundManager.playDefeat();
      alert(t('not_enough_energy') || "Not enough energy! Visit the Merchant or wait for replenishment.");
      return;
    }
    soundManager.playClick();
    startMatch(gameType, mode);
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="text-center mt-2">
        <h2 className="text-3xl font-cinzel font-black gold-gradient tracking-wide mb-1">
          {t('choose_game')}
        </h2>
        <p className="text-xs text-amber-200/70 max-w-sm mx-auto">
          {t('cost_per_match')}
        </p>
      </div>

      <div className="grid gap-6">
        {/* Bone Grid Card */}
        <div className="tavern-card tavern-border rounded-3xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl filter drop-shadow">🦴</span>
                <div>
                  <h3 className="text-2xl font-cinzel font-extrabold text-amber-100 tracking-wider">
                    {t('nav_bone_grid')}
                  </h3>
                  <span className="inline-block bg-red-950/80 border border-red-500/40 text-red-300 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mt-0.5">
                    Tactical 3x3 Stacking
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-amber-200/80 leading-relaxed min-h-[40px]">
              {t('bone_grid_desc')}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => handleStart('bone_grid', 'bot')}
              >
                <Bot size={18} className="text-amber-400" />
                <span>{t('play_vs_bot')}</span>
              </Button>
              <Button
                variant="gold"
                className="flex-1"
                onClick={() => handleStart('bone_grid', 'pvp')}
              >
                <Swords size={18} className="text-stone-950" />
                <span>{t('play_vs_pvp')}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Tavern Dice Card */}
        <div className="tavern-card tavern-border rounded-3xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl filter drop-shadow">🎲</span>
                <div>
                  <h3 className="text-2xl font-cinzel font-extrabold text-amber-100 tracking-wider">
                    {t('nav_tavern_dice')}
                  </h3>
                  <span className="inline-block bg-purple-950/80 border border-purple-500/40 text-purple-300 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mt-0.5">
                    Mystical Poker Clash
                  </span>
                </div>
              </div>
              <Sparkles className="text-purple-400 animate-pulse" size={24} />
            </div>

            <p className="text-xs text-amber-200/80 leading-relaxed min-h-[40px]">
              {t('tavern_dice_desc')}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => handleStart('tavern_dice', 'bot')}
              >
                <Bot size={18} className="text-amber-400" />
                <span>{t('play_vs_bot')}</span>
              </Button>
              <Button
                variant="gold"
                className="flex-1"
                onClick={() => handleStart('tavern_dice', 'pvp')}
              >
                <Swords size={18} className="text-stone-950" />
                <span>{t('play_vs_pvp')}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
