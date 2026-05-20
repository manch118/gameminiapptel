import React, { useEffect, useState } from 'react';
import { Sparkles, Coins } from 'lucide-react';
import { Navigation, TabType } from './shared/components/Navigation';
import { EnergyBar } from './shared/components/EnergyBar';
import { LobbyScreen } from './features/lobby/LobbyScreen';
import { BoneGridScreen } from './features/game/BoneGridScreen';
import { TavernDiceScreen } from './features/game/TavernDiceScreen';
import { ShopScreen } from './features/shop/ShopScreen';
import { InventoryScreen } from './features/inventory/InventoryScreen';
import { LeaderboardScreen } from './features/leaderboard/LeaderboardScreen';
import { ProfileScreen } from './features/profile/ProfileScreen';
import { useMatchStore } from './features/stores/useMatchStore';
import { useUserStore } from './features/stores/useUserStore';
import { initTelegramWebApp } from './shared/telegram';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('lobby');
  const { match } = useMatchStore();
  const { user, hydrateFromTelegram } = useUserStore();

  useEffect(() => {
    const telegram = initTelegramWebApp();

    if (telegram.user) {
      hydrateFromTelegram(telegram.user);
    }
  }, [hydrateFromTelegram]);

  const renderContent = () => {
    if (match) {
      if (match.gameType === 'bone_grid') return <BoneGridScreen />;
      if (match.gameType === 'tavern_dice') return <TavernDiceScreen />;
    }

    switch (activeTab) {
      case 'shop':
        return <ShopScreen />;
      case 'inventory':
        return <InventoryScreen />;
      case 'leaderboard':
        return <LeaderboardScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'lobby':
      default:
        return <LobbyScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0a06] text-amber-100 flex flex-col items-center select-none overflow-x-hidden font-sans">
      {/* Background mystical lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-amber-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 w-full max-w-lg bg-stone-950/90 border-b border-amber-900/60 px-4 py-2.5 flex items-center justify-between backdrop-blur-md shadow-lg">
        {/* Currencies */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-stone-900/80 border border-amber-500/40 px-3 py-1 rounded-full shadow-inner glow-amber">
            <Coins className="text-yellow-400 fill-yellow-400" size={16} />
            <span className="font-mono font-black text-sm text-yellow-300 tracking-tight">{user.coins}</span>
          </div>

          <div className="flex items-center gap-1.5 bg-stone-900/80 border border-yellow-400/40 px-3 py-1 rounded-full shadow-inner glow-amber">
            <Sparkles className="text-yellow-300" size={16} />
            <span className="font-mono font-black text-sm text-amber-200 tracking-tight">{user.stars}</span>
          </div>
        </div>

        {/* Energy Countdown */}
        <EnergyBar />
      </header>

      {/* Main Container */}
      <main className="w-full max-w-lg flex-1 p-4 relative z-10">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      {!match && <Navigation activeTab={activeTab} onSelectTab={setActiveTab} />}
    </div>
  );
};

export default App;
