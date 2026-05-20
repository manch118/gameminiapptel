import React from 'react';
import { Home, Store, Shield, Trophy, User as UserIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { soundManager } from '../audio';
import { cn } from '../../utils/cn';

export type TabType = 'lobby' | 'shop' | 'inventory' | 'leaderboard' | 'profile';

interface NavigationProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onSelectTab }) => {
  const { t } = useTranslation();

  const navItems: { id: TabType; labelKey: string; icon: React.ReactNode }[] = [
    { id: 'lobby', labelKey: 'nav_lobby', icon: <Home size={22} /> },
    { id: 'shop', labelKey: 'nav_shop', icon: <Store size={22} /> },
    { id: 'inventory', labelKey: 'nav_inventory', icon: <Shield size={22} /> },
    { id: 'leaderboard', labelKey: 'nav_leaderboard', icon: <Trophy size={22} /> },
    { id: 'profile', labelKey: 'nav_profile', icon: <UserIcon size={22} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-stone-950/95 border-t border-amber-900/60 px-2 py-2 backdrop-blur-md shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
      <div className="max-w-lg mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (!isActive) soundManager.playClick();
                onSelectTab(item.id);
              }}
              className={cn(
                "flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all",
                isActive ? "text-amber-400 bg-amber-950/50 glow-amber scale-105" : "text-amber-200/60 hover:text-amber-200 hover:bg-stone-900/50"
              )}
            >
              {item.icon}
              <span className="text-[10px] font-cinzel font-semibold mt-1 tracking-wider">
                {t(item.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
