import React from 'react';
import { useTranslation } from 'react-i18next';
import { Flag, Shield } from 'lucide-react';
import { useMatchStore } from '../stores/useMatchStore';
import { useUserStore } from '../stores/useUserStore';
import { Dice } from '../../shared/components/Dice';
import { Button } from '../../shared/components/Button';
import { EndGameModal } from './EndGameModal';
import { cn } from '../../utils/cn';

export const BoneGridScreen: React.FC = () => {
  const { t } = useTranslation();
  const { match, rollBoneGridDice, placeBoneGridDice, surrender } = useMatchStore();
  const { user } = useUserStore();

  if (!match || !match.boneGrid) return null;

  const { player1: p1, player2: p2 } = match.boneGrid;
  const isMyTurn = match.turn === user.id && match.status === 'playing';

  return (
    <div className="flex flex-col h-full max-w-md mx-auto px-2 pb-20 pt-2 select-none">
      <EndGameModal />

      {/* Top Bar / Status */}
      <div className="flex items-center justify-between bg-stone-950/80 border border-amber-900/60 rounded-2xl px-4 py-2.5 mb-4 shadow-xl">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full animate-ping bg-amber-500" />
          <span className="font-cinzel font-bold text-sm text-amber-200 uppercase tracking-wider">
            {isMyTurn ? t('turn_yours') : t('turn_opponent')}
          </span>
        </div>
        <button
          onClick={() => {
            if (confirm("Are you sure you want to surrender?")) surrender();
          }}
          className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-semibold px-2.5 py-1 rounded-lg bg-red-950/40 border border-red-900/50"
        >
          <Flag size={14} />
          <span>{t('surrender')}</span>
        </button>
      </div>

      {/* Opponent Area (Top) */}
      <div className="flex flex-col gap-2 mb-6">
        <div className="flex items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-red-950 border border-red-500/50 flex items-center justify-center font-bold text-sm text-red-300">
              🤖
            </div>
            <span className="font-cinzel font-bold text-sm text-amber-100">{p2.username}</span>
          </div>
          <div className="bg-red-950/80 border border-red-600/60 px-3 py-1 rounded-xl text-center shadow-lg">
            <span className="text-xs text-red-300 font-cinzel tracking-wider block">Total</span>
            <span className="text-xl font-mono font-black text-red-400 glow-red">{p2.totalScore}</span>
          </div>
        </div>

        {/* Opponent 3x3 Grid */}
        <div className="grid grid-cols-3 gap-3 bg-wood p-3 rounded-3xl tavern-border shadow-inner">
          {p2.columns.map((col, cIdx) => (
            <div key={cIdx} className="flex flex-col items-center gap-2 bg-stone-950/70 border border-amber-900/40 rounded-2xl p-2 min-h-[190px] justify-start">
              <div className="w-full text-center pb-1 border-b border-amber-900/40 text-xs font-mono font-bold text-red-300">
                {p2.columnScores[cIdx]}
              </div>
              <div className="flex flex-col gap-2 w-full items-center">
                {col.map((val, dIdx) => (
                  <Dice key={dIdx} size="sm" value={val} skin={p2.equippedSkin} />
                ))}
                {Array.from({ length: 3 - col.length }).map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-lg border border-dashed border-stone-800 bg-stone-900/20" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Center Action Banner / Waiting Dice */}
      <div className="flex items-center justify-center my-2 h-20">
        {isMyTurn ? (
          p1.currentDice === null ? (
            <Button variant="gold" size="lg" className="px-10 py-4 text-lg shadow-amber-500/50 animate-pulse" onClick={rollBoneGridDice}>
              🎲 {t('roll_dice')}
            </Button>
          ) : (
            <div className="flex items-center gap-4 bg-stone-950/90 border-2 border-amber-500 rounded-2xl p-3 shadow-2xl glow-amber animate-bounce">
              <span className="text-xs font-cinzel font-bold text-amber-200 uppercase">{t('place_dice')}:</span>
              <Dice size="md" value={p1.currentDice} skin={p1.equippedSkin} />
            </div>
          )
        ) : p2.currentDice !== null ? (
          <div className="flex items-center gap-3 bg-stone-950/90 border border-red-500/60 rounded-2xl p-3 shadow-xl">
            <span className="text-xs font-cinzel text-red-300">Rival rolled:</span>
            <Dice size="sm" value={p2.currentDice} skin={p2.equippedSkin} />
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm font-cinzel text-amber-200/60">
            <Shield className="animate-spin text-amber-500" size={16} />
            <span>Waiting for rival...</span>
          </div>
        )}
      </div>

      {/* User Area (Bottom) */}
      <div className="flex flex-col gap-2 mt-4">
        {/* User 3x3 Grid */}
        <div className="grid grid-cols-3 gap-3 bg-wood p-3 rounded-3xl tavern-border shadow-inner">
          {p1.columns.map((col, cIdx) => {
            const isFull = col.length >= 3;
            const canPlace = isMyTurn && p1.currentDice !== null && !isFull;

            return (
              <div
                key={cIdx}
                onClick={() => {
                  if (canPlace) placeBoneGridDice(cIdx);
                }}
                className={cn(
                  "flex flex-col items-center gap-2 bg-stone-950/70 border rounded-2xl p-2 min-h-[190px] justify-end transition-all select-none",
                  canPlace ? "border-amber-400 bg-amber-950/30 cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.3)] animate-pulse" : "border-amber-900/40"
                )}
              >
                <div className="flex flex-col gap-2 w-full items-center">
                  {Array.from({ length: 3 - col.length }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-10 h-10 rounded-lg border border-dashed transition-colors flex items-center justify-center text-xs",
                        canPlace ? "border-amber-400/80 bg-amber-500/10 text-amber-300 font-bold" : "border-stone-800 bg-stone-900/20 text-transparent"
                      )}
                    >
                      {canPlace && i === 0 && "⬇"}
                    </div>
                  ))}
                  {col.map((val, dIdx) => (
                    <Dice key={dIdx} size="sm" value={val} skin={p1.equippedSkin} />
                  ))}
                </div>
                <div className="w-full text-center pt-1 border-t border-amber-900/40 text-xs font-mono font-bold text-amber-300">
                  {p1.columnScores[cIdx]}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between px-3 mt-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-950 border border-amber-500/50 flex items-center justify-center font-bold text-sm text-amber-300 overflow-hidden">
              {user.avatarUrl ? <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" /> : "🛡️"}
            </div>
            <span className="font-cinzel font-bold text-sm text-amber-100">{user.username}</span>
          </div>
          <div className="bg-amber-950/80 border border-amber-500/60 px-4 py-1.5 rounded-xl text-center shadow-lg glow-amber">
            <span className="text-xs text-amber-300 font-cinzel tracking-wider block">Total</span>
            <span className="text-2xl font-mono font-black text-amber-400">{p1.totalScore}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
