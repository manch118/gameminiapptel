import WebApp from '@twa-dev/sdk';

export interface TelegramUserProfile {
  id: number;
  username: string;
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
}

export interface TelegramLaunchState {
  isTelegram: boolean;
  platform?: string;
  startParam?: string;
  user?: TelegramUserProfile;
}

const isDebugEnabled = import.meta.env.VITE_TELEGRAM_DEBUG === 'true';

const logDebug = (...args: unknown[]) => {
  if (isDebugEnabled) {
    console.info('[telegram]', ...args);
  }
};

export const initTelegramWebApp = (): TelegramLaunchState => {
  try {
    WebApp.ready();
    WebApp.expand();
    WebApp.enableClosingConfirmation();

    if (WebApp.setHeaderColor) {
      WebApp.setHeaderColor('#0f0a06');
    }

    if (WebApp.setBackgroundColor) {
      WebApp.setBackgroundColor('#0f0a06');
    }

    const tgUser = WebApp.initDataUnsafe?.user;
    const displayName = [tgUser?.first_name, tgUser?.last_name].filter(Boolean).join(' ');
    const user = tgUser
      ? {
          id: tgUser.id,
          username: displayName || tgUser.username || `player_${tgUser.id}`,
          firstName: tgUser.first_name || tgUser.username || 'Player',
          lastName: tgUser.last_name,
          avatarUrl: tgUser.photo_url
        }
      : undefined;

    const state: TelegramLaunchState = {
      isTelegram: Boolean(WebApp.initData || user),
      platform: WebApp.platform,
      startParam: WebApp.initDataUnsafe?.start_param,
      user
    };

    logDebug('initialized', state);
    return state;
  } catch (error) {
    logDebug('browser preview mode', error);
    return { isTelegram: false };
  }
};

export const openTelegramBot = () => {
  const botUsername = import.meta.env.VITE_TELEGRAM_BOT_USERNAME;

  if (!botUsername || botUsername === 'your_bot_username') {
    return false;
  }

  const botUrl = `https://t.me/${botUsername.replace(/^@/, '')}/${import.meta.env.VITE_TELEGRAM_APP_NAME}`;

  try {
    WebApp.openTelegramLink(botUrl);
  } catch {
    window.open(botUrl, '_blank', 'noopener,noreferrer');
  }

  return true;
};
