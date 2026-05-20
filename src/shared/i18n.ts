import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      app_title: "Tavern of Bones",
      nav_lobby: "Tavern",
      nav_bone_grid: "Bone Grid",
      nav_tavern_dice: "Tavern Dice",
      nav_shop: "Merchant",
      nav_inventory: "Vault",
      nav_leaderboard: "Rankings",
      nav_profile: "Scrolls",
      
      // Energy & Currencies
      energy: "Energy",
      energy_free: "Free Energy",
      energy_reserve: "Reserve Flasks",
      coins: "Gold Coins",
      stars: "Telegram Stars",
      buy_energy_btn: "Refill Energy",

      // Lobby / Game selection
      choose_game: "Choose Your Gamble",
      bone_grid_desc: "Tactical 3x3 dice stacking duel. Match columns to multiply scores and smash rival dice!",
      tavern_dice_desc: "Mystical poker dice clash. Roll 5 dice up to 3 times to forge legendary combinations!",
      play_vs_bot: "Duel Automaton",
      play_vs_pvp: "Seek Real Challenger",
      cost_per_match: "Entry: 15 Energy",
      not_enough_energy: "Not enough energy! Visit the Merchant or use reserve flasks.",

      // In game
      turn_yours: "Your Turn!",
      turn_opponent: "Rival is pondering...",
      surrender: "Flee Battle",
      roll_dice: "Roll Bones",
      place_dice: "Select Column",
      lock_dice: "Lock Dice",
      rolls_left: "Rolls Left",
      score: "Score",
      column_full: "Column Full",

      // Tavern Dice combos
      combo_ones: "Ones",
      combo_twos: "Twos",
      combo_threes: "Threes",
      combo_fours: "Fours",
      combo_fives: "Fives",
      combo_sixes: "Sixes",
      combo_three_kind: "Three of a Kind",
      combo_four_kind: "Four of a Kind",
      combo_full_house: "Full House",
      combo_small_straight: "Tavern Straight (4)",
      combo_large_straight: "Dragon's Breath (5)",
      combo_five_kind: "Five of a Kind",
      combo_chance: "Mystic Chance",
      score_combo_btn: "Forge Combo",

      // End Game
      victory: "Legendary Victory!",
      defeat: "Crushing Defeat",
      tie: "Honorable Standstill",
      reward: "Bounty Won",
      play_again: "Rematch",
      back_to_lobby: "Return to Tavern",

      // Shop
      shop_title: "The Merchant's Bazaar",
      shop_subtitle: "Exchange Gold and Stars for rare skins and potent energy elixirs",
      tab_dice: "Dice Skins",
      tab_boards: "Tavern Boards",
      tab_energy: "Elixirs",
      tab_coins: "Gold Chests",
      buy_for_stars: "Buy for {{price}} ⭐",
      buy_for_coins: "Buy for {{price}} 🪙",
      equipped: "Equipped",
      equip: "Equip",
      purchased: "Acquired",

      // Inventory
      inventory_title: "Your Vault",
      inventory_empty: "Your vault is empty. Visit the merchant to acquire mystical items.",

      // Leaderboard
      leaderboard_title: "Champions of the Tavern",
      rank: "Rank",
      player: "Challenger",
      rating: "Rating",
      wins: "Wins",

      // Profile
      profile_title: "Your Chronicle",
      level: "Level",
      stats_overview: "Combat Record",
      win_rate: "Win Rate",
      total_matches: "Battles Fought",
      win_streak: "Win Streak",
      sound_fx: "Sound Effects",
      language: "Language",
      save_settings: "Save Chronicle"
    }
  },
  ru: {
    translation: {
      app_title: "Таверна Костей",
      nav_lobby: "Таверна",
      nav_bone_grid: "Сетка Костей",
      nav_tavern_dice: "Кубики Таверны",
      nav_shop: "Торговец",
      nav_inventory: "Хранилище",
      nav_leaderboard: "Зал Славы",
      nav_profile: "Свитки",
      
      // Energy & Currencies
      energy: "Энергия",
      energy_free: "Свободная энергия",
      energy_reserve: "Фляги резерва",
      coins: "Золотые монеты",
      stars: "Telegram Stars",
      buy_energy_btn: "Восполнить энергию",

      // Lobby / Game selection
      choose_game: "Выберите испытание",
      bone_grid_desc: "Тактическая дуэль 3x3. Совмещайте кости в колонках для умножения очков и уничтожайте кубики врага!",
      tavern_dice_desc: "Мистический покер на костях. Бросайте 5 кубиков до 3 раз, чтобы создать легендарные комбинации!",
      play_vs_bot: "Дуэль с Автоматоном",
      play_vs_pvp: "Поиск Соперника",
      cost_per_match: "Вход: 15 Энергии",
      not_enough_energy: "Недостаточно энергии! Посетите Торговца или используйте резерв.",

      // In game
      turn_yours: "Ваш Ход!",
      turn_opponent: "Соперник размышляет...",
      surrender: "Покинуть бой",
      roll_dice: "Бросить кости",
      place_dice: "Выбрать колонку",
      lock_dice: "Зафиксировать",
      rolls_left: "Осталось бросков",
      score: "Счёт",
      column_full: "Колонка заполнена",

      // Tavern Dice combos
      combo_ones: "Единицы",
      combo_twos: "Двойки",
      combo_threes: "Тройки",
      combo_fours: "Четвёрки",
      combo_fives: "Пятёрки",
      combo_sixes: "Шестёрки",
      combo_three_kind: "Сет (3 одинаковых)",
      combo_four_kind: "Каре (4 одинаковых)",
      combo_full_house: "Фулл Хаус",
      combo_small_straight: "Малый Стрит (4)",
      combo_large_straight: "Дыхание Дракона (5)",
      combo_five_kind: "Покер (5 одинаковых)",
      combo_chance: "Мистический Шанс",
      score_combo_btn: "Записать комбинацию",

      // End Game
      victory: "Легендарная Победа!",
      defeat: "Сокрушительное Поражение",
      tie: "Равный Исход",
      reward: "Получена Награда",
      play_again: "Реванш",
      back_to_lobby: "В Таверну",

      // Shop
      shop_title: "Лавка Торговца",
      shop_subtitle: "Обменивайте золото и звёзды на редкие облики и мощные эликсиры",
      tab_dice: "Кубики",
      tab_boards: "Доски",
      tab_energy: "Эликсиры",
      tab_coins: "Сундуки Золота",
      buy_for_stars: "Купить за {{price}} ⭐",
      buy_for_coins: "Купить за {{price}} 🪙",
      equipped: "Надето",
      equip: "Надеть",
      purchased: "Куплено",

      // Inventory
      inventory_title: "Ваше Хранилище",
      inventory_empty: "Ваше хранилище пусто. Загляните к торговцу за диковинками.",

      // Leaderboard
      leaderboard_title: "Чемпионы Таверны",
      rank: "Ранг",
      player: "Игрок",
      rating: "Рейтинг",
      wins: "Победы",

      // Profile
      profile_title: "Ваша Летопись",
      level: "Уровень",
      stats_overview: "Боевая сводка",
      win_rate: "Доля побед",
      total_matches: "Проведено боёв",
      win_streak: "Серия побед",
      sound_fx: "Звуковые эффекты",
      language: "Язык",
      save_settings: "Сохранить"
    }
  },
  uk: {
    translation: {
      app_title: "Таверна Кісток",
      nav_lobby: "Таверна",
      nav_bone_grid: "Сітка Кісток",
      nav_tavern_dice: "Кубики Таверни",
      nav_shop: "Торговець",
      nav_inventory: "Сховище",
      nav_leaderboard: "Зал Слави",
      nav_profile: "Сувої",
      
      // Energy & Currencies
      energy: "Енергія",
      energy_free: "Вільна енергія",
      energy_reserve: "Фляги резерву",
      coins: "Золоті монети",
      stars: "Telegram Stars",
      buy_energy_btn: "Поповнити енергію",

      // Lobby / Game selection
      choose_game: "Оберіть випробування",
      bone_grid_desc: "Тактична дуель 3x3. Об'єднуйте кістки у стовпцях для множення балів і руйнуйте кубики суперника!",
      tavern_dice_desc: "Містичний покер на кістках. Кидайте 5 кубиків до 3 разів, щоб створити легендарні комбінації!",
      play_vs_bot: "Дуель з Автоматоном",
      play_vs_pvp: "Пошук Суперника",
      cost_per_match: "Вхід: 15 Енергії",
      not_enough_energy: "Недостатньо енергії! Завітайте до Торговця або використайте резерв.",

      // In game
      turn_yours: "Ваш Хід!",
      turn_opponent: "Суперник розмірковує...",
      surrender: "Покинути бій",
      roll_dice: "Кинути кістки",
      place_dice: "Обрати стовпець",
      lock_dice: "Зафіксувати",
      rolls_left: "Залишилось кидків",
      score: "Рахунок",
      column_full: "Стовпець заповнено",

      // Tavern Dice combos
      combo_ones: "Одиниці",
      combo_twos: "Двійки",
      combo_threes: "Трійки",
      combo_fours: "Четвірки",
      combo_fives: "П'ятірки",
      combo_sixes: "Шістки",
      combo_three_kind: "Сет (3 однакові)",
      combo_four_kind: "Каре (4 однакові)",
      combo_full_house: "Фул Хаус",
      combo_small_straight: "Малий Стріт (4)",
      combo_large_straight: "Подих Дракона (5)",
      combo_five_kind: "Покер (5 однакових)",
      combo_chance: "Містичний Шанс",
      score_combo_btn: "Записати комбінацію",

      // End Game
      victory: "Легендарна Перемога!",
      defeat: "Нищівна Поразка",
      tie: "Рівний Підсумок",
      reward: "Отримана Нагорода",
      play_again: "Реванш",
      back_to_lobby: "У Таверну",

      // Shop
      shop_title: "Крамниця Торговця",
      shop_subtitle: "Обмінюйте золото та зірки на рідкісні образи та потужні еліксири",
      tab_dice: "Кубики",
      tab_boards: "Дошки",
      tab_energy: "Еліксири",
      tab_coins: "Скрині Золота",
      buy_for_stars: "Придбати за {{price}} ⭐",
      buy_for_coins: "Придбати за {{price}} 🪙",
      equipped: "Одягнено",
      equip: "Одягнути",
      purchased: "Придбано",

      // Inventory
      inventory_title: "Ваше Сховище",
      inventory_empty: "Ваше сховище порожнє. Завітайте до крамниці по дивовижі.",

      // Leaderboard
      leaderboard_title: "Чемпіони Таверни",
      rank: "Ранг",
      player: "Гравець",
      rating: "Рейтинг",
      wins: "Перемоги",

      // Profile
      profile_title: "Ваш Літопис",
      level: "Рівень",
      stats_overview: "Бойовий звіт",
      win_rate: "Відсоток перемог",
      total_matches: "Проведено боїв",
      win_streak: "Серія перемог",
      sound_fx: "Звукові ефекти",
      language: "Мова",
      save_settings: "Зберегти"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
