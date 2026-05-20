import React from 'react';
import { useTranslation } from 'react-i18next';
import { Flag, Sparkles, CheckCircle2 } from 'lucide-react';
import { useMatchStore } from '../stores/useMatchStore';
import { useUserStore } from '../stores/useUserStore';
import { Dice } from '../../shared/components/Dice';
import { Button } from '../../shared/components/Button';
import { EndGameModal } from './EndGameModal';
import { cn } from '../../utils/cn';

// Scoring preview helper
const calculatePreviewScore = (dice: number[], comboKey: string): number => {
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

export const TavernDiceScreen: React.FC = () => {
  const { t } = useTranslation();
  const { match, rollTavernDice, toggleLockTavernDice, scoreTavernCombo, surrender } = useMatchStore();
  const { user } = useUserStore();

  if (!match || !match.tavernDice) return null;

  const { player1: p1, player2: p2 } = match.tavernDice;
  const isMyTurn = match.turn === user.id && match.status === 'playing';
  const currentDiceValues = p1.dice.map((d) => d.value);

  const categories = [
    { id: 'ones', labelKey: 'combo_ones' },
    { id: 'twos', labelKey: 'combo_twos' },
    { id: 'threes', labelKey: 'combo_threes' },
    { id: 'fours', labelKey: 'combo_fours' },
    { id: 'fives', labelKey: 'combo_fives' },
    { id: 'sixes', labelKey: 'combo_sixes' },
    { id: 'three_kind', labelKey: 'combo_three_kind' },
    { id: 'four_kind', labelKey: 'combo_four_kind' },
    { id: 'full_house', labelKey: 'combo_full_house' },
    { id: 'small_straight', labelKey: 'combo_small_straight' },
    { id: 'large_straight', labelKey: 'combo_large_straight' },
    { id: 'five_kind', labelKey: 'combo_five_kind' },
    { id: 'chance', labelKey: 'combo_chance' },
  ];

  return (
    <div className="flex flex-col h-full max-w-md mx-auto px-2 pb-24 pt-2 select-none">
      <EndGameModal />

      {/* Header Bar */}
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

      {/* Score Summary Box */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-stone-950/80 border border-amber-900/60 rounded-2xl p-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-xl">🛡️</span>
            <div>
              <div className="text-xs font-bold text-amber-100">{user.username}</div>
              <div className="text-[10px] text-amber-400 font-mono">Score: {p1.totalScore}</div>
            </div>
          </div>
          <div className="text-sm font-bold font-mono text-amber-400 bg-amber-950/50 px-2 py-0.5 rounded-lg border border-amber-800/40">
            {p1.totalScore}
          </div>
        </div>

        <div className="bg-stone-950/80 border border-red-900/60 rounded-2xl p-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-xl">🤖</span>
            <div>
              <div className="text-xs font-bold text-red-300">{p2.username}</div>
              <div className="text-[10px] text-red-400 font-mono">Score: {p2.totalScore}</div>
            </div>
          </div>
          <div className="text-sm font-bold font-mono text-red-400 bg-red-950/50 px-2 py-0.5 rounded-lg border border-red-800/40">
            {p2.totalScore}
          </div>
        </div>
      </div>

      {/* Main Dice Table */}
      <div className="tavern-card tavern-border rounded-3xl p-6 mb-4 flex flex-col items-center gap-6 relative shadow-2xl">
        <div className="absolute top-2 right-4 flex items-center gap-1 text-xs text-amber-300/80 font-mono">
          <Sparkles size={14} className="text-amber-400" />
          <span>{t('rolls_left')}: {isMyTurn ? p1.rollsLeft : p2.rollsLeft}</span>
        </div>

        <div className="text-sm font-cinzel font-bold text-amber-200 mt-2">
          {isMyTurn ? "Your Tavern Dice" : "Rival's Dice"}
        </div>

        {/* 5 Dice Display */}
        <div className="flex items-center justify-center gap-3 flex-wrap min-h-[70px]">
          {(isMyTurn ? p1.dice : p2.dice).map((d, index) => (
            <Dice
              key={index}
              size="md"
              value={d.value}
              locked={d.locked}
              skin={isMyTurn ? p1.equippedSkin : p2.equippedSkin}
              onClick={() => {
                if (isMyTurn && p1.rollsLeft < 3) toggleLockTavernDice(index);
              }}
            />
          ))}
        </div>

        {isMyTurn && (
          <Button
            variant="gold"
            size="lg"
            disabled={p1.rollsLeft <= 0}
            onClick={rollTavernDice}
            className="w-full max-w-xs shadow-amber-500/30"
          >
            🎲 {t('roll_dice')} ({p1.rollsLeft})
          </Button>
        )}
      </div>

      {/* Score Sheet Categories */}
      <div className="bg-wood tavern-border rounded-3xl p-4 shadow-inner flex flex-col gap-2">
        <div className="text-xs font-cinzel font-bold text-amber-200 uppercase px-2 pb-1 border-b border-amber-900/60 flex justify-between">
          <span>Scoring Combinations</span>
          <span>Your Points</span>
        </div>

        <div className="grid gap-2 max-h-72 overflow-y-auto pr-1">
          {categories.map((cat) => {
            const scoredVal = p1.scoreSheet[cat.id];
            const isScored = scoredVal !== null && scoredVal !== undefined;
            const previewVal = (isMyTurn && p1.rollsLeft < 3 && !isScored) ? calculatePreviewScore(currentDiceValues, cat.id) : null;

            return (
              <div
                key={cat.id}
                onClick={() => {
                  if (previewVal !== null) scoreTavernCombo(cat.id);
                }}
                className={cn(
                  "flex items-center justify-between p-3 rounded-2xl border transition-all select-none",
                  isScored
                    ? "bg-stone-900/80 border-stone-800 opacity-60 pointer-events-none"
                    : previewVal !== null
                    ? "bg-amber-950/80 border-amber-500/80 cursor-pointer shadow-lg glow-amber hover:bg-amber-900/80"
                    : "bg-stone-950/60 border-amber-900/40 opacity-80"
                )}
              >
                <div className="flex items-center gap-2">
                  {isScored ? (
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-amber-500/60" />
                  )}
                  <span className="text-xs font-bold text-amber-100">{t(cat.labelKey)}</span>
                </div>

                {isScored ? (
                  <span className="text-sm font-mono font-bold text-stone-300 bg-stone-800/80 px-2.5 py-1 rounded-lg">
                    {scoredVal}
                  </span>
                ) : previewVal !== null ? (
                  <button className="text-xs font-mono font-extrabold bg-gradient-to-r from-amber-500 to-yellow-400 text-stone-950 px-3 py-1 rounded-xl shadow-md uppercase tracking-wider animate-pulse">
                    +{previewVal} pts
                  </button>
                ) : (
                  <span className="text-xs text-stone-500 font-mono">--</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
