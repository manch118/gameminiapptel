import React from 'react';
import { useTranslation } from 'react-i18next';
import { Volume2, VolumeX, Globe, Award, Zap, Swords } from 'lucide-react';
import { useUserStore } from '../stores/useUserStore';
import { useSettingsStore } from '../stores/useSettingsStore';
import { Button } from '../../shared/components/Button';
import { cn } from '../../utils/cn';

export const ProfileScreen: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useUserStore();
  const { soundEnabled, toggleSound, language, setLanguage } = useSettingsStore();

  const { wins, losses, ties, totalPlayed, winStreak } = user.stats;
  const winRate = totalPlayed > 0 ? Math.round((wins / totalPlayed) * 100) : 0;
  const xpPercent = Math.min(100, Math.round((user.xp / user.nextLevelXp) * 100));

  return (
    <div className="flex flex-col gap-6 pb-24 px-2">
      <div className="text-center mt-2">
        <h2 className="text-3xl font-cinzel font-black gold-gradient tracking-wide mb-1">
          {t('profile_title')}
        </h2>
        <p className="text-xs text-amber-200/70 max-w-sm mx-auto">
          Chronicle of your legendary deeds and battlefield settings
        </p>
      </div>

      {/* User Card & Level Banner */}
      <div className="tavern-card tavern-border rounded-3xl p-6 flex flex-col gap-5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-stone-950/90 border-2 border-amber-500 flex items-center justify-center text-4xl shadow-inner relative glow-amber">
            🛡️
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 text-xs font-black px-2 py-0.5 rounded-full border border-yellow-300 shadow">
              {user.level}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-cinzel font-extrabold text-amber-100">
              {user.username}
            </h3>
            <span className="text-xs text-amber-400 font-medium font-cinzel">
              Tavern Gladiator • Rank {user.rating}
            </span>
          </div>
        </div>

        {/* XP Progress */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs font-cinzel font-bold text-amber-200/80">
            <span>{t('level')} {user.level} Progress</span>
            <span className="font-mono text-amber-400">{user.xp} / {user.nextLevelXp} XP</span>
          </div>
          <div className="w-full h-3.5 bg-stone-950 rounded-full border border-amber-900/60 overflow-hidden shadow-inner p-0.5">
            <div
              style={{ width: `${xpPercent}%` }}
              className="h-full bg-gradient-to-r from-amber-600 to-yellow-400 rounded-full shadow-md transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* Combat Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-stone-950/80 border border-amber-900/60 rounded-3xl p-4 flex flex-col gap-1 shadow-lg">
          <div className="flex items-center gap-2 text-amber-400">
            <Swords size={18} />
            <span className="text-xs font-cinzel font-bold uppercase">{t('total_matches')}</span>
          </div>
          <div className="text-3xl font-mono font-black text-amber-100 mt-1">{totalPlayed}</div>
          <div className="text-[10px] text-amber-400/80">{wins} W / {losses} L / {ties} T</div>
        </div>

        <div className="bg-stone-950/80 border border-amber-900/60 rounded-3xl p-4 flex flex-col gap-1 shadow-lg">
          <div className="flex items-center gap-2 text-emerald-400">
            <Award size={18} />
            <span className="text-xs font-cinzel font-bold uppercase">{t('win_rate')}</span>
          </div>
          <div className="text-3xl font-mono font-black text-emerald-300 mt-1">{winRate}%</div>
          <div className="text-[10px] text-emerald-400/80">Streak: {winStreak} 🔥</div>
        </div>
      </div>

      {/* Settings / Preferences */}
      <div className="tavern-card tavern-border rounded-3xl p-5 flex flex-col gap-4 shadow-xl">
        <h3 className="text-sm font-cinzel font-bold text-amber-300 uppercase pb-2 border-b border-amber-900/60 flex items-center gap-2">
          <Zap size={18} />
          <span>Chronicle Settings</span>
        </h3>

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/20 p-2.5 rounded-xl border border-amber-500/40 text-amber-400">
              {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </div>
            <div>
              <div className="font-bold text-sm text-amber-100">{t('sound_fx')}</div>
              <div className="text-xs text-amber-200/60">Atmospheric audio & dice clacks</div>
            </div>
          </div>
          <Button variant={soundEnabled ? "gold" : "secondary"} size="sm" onClick={toggleSound}>
            {soundEnabled ? "Enabled" : "Muted"}
          </Button>
        </div>

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <div className="bg-purple-500/20 p-2.5 rounded-xl border border-purple-500/40 text-purple-400">
              <Globe size={20} />
            </div>
            <div>
              <div className="font-bold text-sm text-amber-100">{t('language')}</div>
              <div className="text-xs text-amber-200/60">Choose your chronicle dialect</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-stone-900 p-1 rounded-xl border border-amber-900/60">
            {(['en', 'ru', 'uk'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold uppercase transition-all select-none",
                  language === lang ? "bg-amber-600 text-stone-950 glow-amber font-black" : "text-amber-200/60 hover:text-amber-200"
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
