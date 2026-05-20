import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, Home, Skull } from 'lucide-react';
import { Modal } from '../../shared/components/Modal';
import { Button } from '../../shared/components/Button';
import { useMatchStore } from '../stores/useMatchStore';
import { useUserStore } from '../stores/useUserStore';

export const EndGameModal: React.FC = () => {
  const { t } = useTranslation();
  const { match, resetMatch, startMatch } = useMatchStore();
  const { user } = useUserStore();

  const isEnded = match?.status === 'ended';
  const isWinner = match?.winnerId === user.id;
  const isTie = match?.winnerId === 'tie';

  useEffect(() => {
    if (isEnded && isWinner) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isEnded, isWinner]);

  if (!isEnded || !match) return null;

  return (
    <Modal isOpen={isEnded} onClose={resetMatch} className="max-w-sm text-center">
      <div className="flex flex-col items-center gap-5 py-4">
        {isWinner ? (
          <>
            <div className="w-20 h-20 bg-amber-500/20 border-2 border-amber-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-bounce">
              <Trophy size={44} className="text-amber-400" />
            </div>
            <h2 className="text-3xl font-cinzel font-black gold-gradient tracking-wide">
              {t('victory')}
            </h2>
            <p className="text-sm text-amber-200/80">
              {t('reward')}: +100 🪙 & +50 XP
            </p>
          </>
        ) : isTie ? (
          <>
            <div className="w-20 h-20 bg-stone-700/30 border-2 border-stone-500 rounded-full flex items-center justify-center">
              <RefreshCw size={44} className="text-stone-400" />
            </div>
            <h2 className="text-3xl font-cinzel font-black text-stone-200 tracking-wide">
              {t('tie')}
            </h2>
            <p className="text-sm text-amber-200/80">
              {t('reward')}: +25 🪙 & +10 XP
            </p>
          </>
        ) : (
          <>
            <div className="w-20 h-20 bg-red-950/40 border-2 border-red-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse">
              <Skull size={44} className="text-red-500" />
            </div>
            <h2 className="text-3xl font-cinzel font-black text-red-500 tracking-wide glow-red">
              {t('defeat')}
            </h2>
            <p className="text-sm text-amber-200/80">
              Better luck next time in the Tavern...
            </p>
          </>
        )}

        <div className="flex flex-col w-full gap-3 mt-4">
          <Button
            variant="gold"
            onClick={() => {
              const { gameType, gameMode } = match;
              resetMatch();
              startMatch(gameType, gameMode);
            }}
          >
            <RefreshCw size={18} />
            <span>{t('play_again')}</span>
          </Button>
          <Button variant="secondary" onClick={resetMatch}>
            <Home size={18} />
            <span>{t('back_to_lobby')}</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
};
