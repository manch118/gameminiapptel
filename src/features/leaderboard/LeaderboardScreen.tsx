import React from 'react';
import { useTranslation } from 'react-i18next';
import { Trophy, Crown, Medal } from 'lucide-react';
import { useUserStore } from '../stores/useUserStore';
import { LeaderboardEntry } from '../../entities/types';
import { cn } from '../../utils/cn';

const initialLeaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: 1, username: "BjorneIron", rating: 2150, wins: 142, level: 15, avatarUrl: "🛡️" },
  { rank: 2, userId: 2, username: "Ragnarock", rating: 1980, wins: 115, level: 12, avatarUrl: "🪓" },
  { rank: 3, userId: 3, username: "ValkyrieQueen", rating: 1840, wins: 98, level: 10, avatarUrl: "🦅" },
  { rank: 4, userId: 4, username: "MerlinWarlock", rating: 1720, wins: 84, level: 9, avatarUrl: "🔮" },
  { rank: 5, userId: 5, username: "ShadowStalker", rating: 1650, wins: 76, level: 8, avatarUrl: "🗡️" },
  { rank: 6, userId: 6, username: "GrogMaster", rating: 1590, wins: 62, level: 7, avatarUrl: "🍺" },
  { rank: 7, userId: 7, username: "ThorinOak", rating: 1480, wins: 51, level: 6, avatarUrl: "👑" },
];

export const LeaderboardScreen: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useUserStore();

  const entries: LeaderboardEntry[] = [
    ...initialLeaderboard,
    {
      rank: 12,
      userId: user.id,
      username: user.username,
      rating: user.rating,
      wins: user.stats.wins,
      level: user.level,
      avatarUrl: "🛡️"
    }
  ].sort((a, b) => b.rating - a.rating).map((entry, index) => ({ ...entry, rank: index + 1 }));

  return (
    <div className="flex flex-col gap-6 pb-24 px-2">
      <div className="text-center mt-2">
        <h2 className="text-3xl font-cinzel font-black gold-gradient tracking-wide mb-1">
          {t('leaderboard_title')}
        </h2>
        <p className="text-xs text-amber-200/70 max-w-sm mx-auto">
          Elite rankings determined by dice duels across the realm
        </p>
      </div>

      <div className="tavern-card tavern-border rounded-3xl p-4 flex flex-col gap-3 shadow-2xl">
        <div className="flex items-center justify-between px-3 py-2 border-b border-amber-900/60 text-xs font-cinzel font-bold text-amber-200 uppercase">
          <span className="w-12 text-center">{t('rank')}</span>
          <span className="flex-1">{t('player')}</span>
          <span className="text-right">{t('rating')}</span>
        </div>

        <div className="flex flex-col gap-2">
          {entries.map((entry) => {
            const isUser = entry.userId === user.id;

            return (
              <div
                key={entry.userId}
                className={cn(
                  "flex items-center justify-between p-3 rounded-2xl transition-all",
                  isUser
                    ? "bg-gradient-to-r from-amber-600/40 via-amber-900/60 to-amber-950 border border-amber-400/80 shadow-lg glow-amber"
                    : "bg-stone-950/70 border border-amber-900/30 hover:border-amber-900/60"
                )}
              >
                <div className="w-12 flex items-center justify-center font-cinzel font-black text-base">
                  {entry.rank === 1 && <Crown className="text-yellow-400 glow-amber" size={22} />}
                  {entry.rank === 2 && <Medal className="text-stone-300" size={22} />}
                  {entry.rank === 3 && <Medal className="text-amber-600" size={22} />}
                  {entry.rank > 3 && <span className="text-amber-400 font-mono">{entry.rank}</span>}
                </div>

                <div className="flex-1 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-900 border border-amber-500/40 flex items-center justify-center text-xl shadow-inner">
                    {entry.avatarUrl || "🛡️"}
                  </div>
                  <div>
                    <div className={cn("font-cinzel font-extrabold text-sm tracking-wider", isUser ? "text-amber-100" : "text-amber-200/90")}>
                      {entry.username} {isUser && "(You)"}
                    </div>
                    <div className="text-[10px] text-amber-400/80 font-medium">
                      Lvl {entry.level} • {entry.wins} {t('wins')}
                    </div>
                  </div>
                </div>

                <div className="text-right pr-2">
                  <div className="text-sm font-mono font-black text-amber-400 flex items-center gap-1 justify-end">
                    <Trophy size={14} className="text-amber-500" />
                    <span>{entry.rating}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
