// VYRIY: CHRONICLES OF KYIVAN RUS' — Items, Valheim 3-Slot Foods, Tools, Weapons, Armor & Crafting Recipes

(function () {
  'use strict';

  const ITEMS = {
    // Raw Materials
    wood:          { id: 'wood', icon: '🪵', en: 'Birch & Pine Wood', uk: 'Деревина', type: 'mat' },
    oak_wood:      { id: 'oak_wood', icon: '🌳', en: 'Seasoned Oak Timber', uk: 'Міцний Дуб', type: 'mat' },
    stone:         { id: 'stone', icon: '🪨', en: 'Granite Stone', uk: 'Камінь', type: 'mat' },
    flint:         { id: 'flint', icon: '🔪', en: 'Dnipro Flint', uk: 'Річковий Кремінь', type: 'mat' },
    leather:       { id: 'leather', icon: '🦌', en: 'Boar Hide', uk: 'Шкура Вепра', type: 'mat' },
    copper_ore:    { id: 'copper_ore', icon: '🧡', en: 'Copper Ore', uk: 'Мідна Руда', type: 'mat' },
    iron_ore:      { id: 'iron_ore', icon: '⛓️', en: 'Prypiat Bog-Iron', uk: 'Болотне Залізо', type: 'mat' },
    bronze:        { id: 'bronze', icon: '🥉', en: 'Rus Bronze Ingot', uk: 'Злиток Бронзи', type: 'mat' },
    steel:         { id: 'steel', icon: '🥈', en: 'Kyivan Steel Ingot', uk: 'Руська Криця', type: 'mat' },

    // Boss Summon Offerings & Trophies
    boar_tusk:     { id: 'boar_tusk', icon: '🦷', en: 'Wild Boar Tusk', uk: 'Ікло Вепра', type: 'mat' },
    ancient_acorn: { id: 'ancient_acorn', icon: '🌰', en: 'Cursed Dibrova Acorn', uk: 'Заклятий Жолудь', type: 'mat' },
    upir_fang:     { id: 'upir_fang', icon: '🩸', en: 'Swamp Upir Fang', uk: 'Ікло Упиря', type: 'mat' },
    trophy_vepr:   { id: 'trophy_vepr', icon: '🐗', en: 'Trophy: Tur-Vepr', uk: 'Трофей: Тур-Вепр', type: 'trophy' },
    trophy_lisovyk:{ id: 'trophy_lisovyk', icon: '🦌', en: 'Trophy: Lisovyk', uk: 'Трофей: Лісовик', type: 'trophy' },
    trophy_zmiy:   { id: 'trophy_zmiy', icon: '🐉', en: 'Trophy: Zmiy Horynych', uk: 'Трофей: Змій Горинич', type: 'trophy' },

    // Valheim 3-Slot Foods & Mead
    kalyna:        { id: 'kalyna', icon: '🍒', en: 'Kalyna Berries', uk: 'Ягоди Калини', type: 'food', hp: 15, stam: 32, regen: 1.2, dur: 420, color: '#e03138' },
    mushroom:      { id: 'mushroom', icon: '🍄', en: 'Dibrova Mushroom', uk: 'Лісовий Гриб', type: 'food', hp: 22, stam: 22, regen: 1.5, dur: 480, color: '#d96b2b' },
    honey:         { id: 'honey', icon: '🍯', en: 'Wild Forest Honey', uk: 'Дикий Мед', type: 'food', hp: 16, stam: 46, regen: 2.2, dur: 520, color: '#f3c13a' },
    boar_meat:     { id: 'boar_meat', icon: '🥩', en: 'Raw Boar Meat', uk: 'Сире М’ясо Вепра', type: 'mat' },
    roasted_meat:  { id: 'roasted_meat', icon: '🍖', en: 'Roasted Boar Meat', uk: 'Печене М’ясо', type: 'food', hp: 42, stam: 18, regen: 2.4, dur: 600, color: '#b84a27' },
    kulish:        { id: 'kulish', icon: '🍲', en: 'Princely Kulish Stew', uk: 'Княжий Куліш', type: 'food', hp: 62, stam: 38, regen: 3.5, dur: 780, color: '#e89c38' },
    medovukha:     { id: 'medovukha', icon: '🍺', en: 'Kyivan Honey Mead', uk: 'Медовуха (+60 HP/Stam)', type: 'potion', healHp: 60, healStam: 65 },

    // Tools & Weapons (Equipable on Hotbar 1-8)
    hammer:        { id: 'hammer', icon: '🔨', en: "Carpenter's Hammer", uk: 'Молоток Тесляра', type: 'tool', kind: 'hammer', dmg: 8 },
    torch:         { id: 'torch', icon: '🔥', en: 'Pine Resin Torch', uk: 'Смолоскип', type: 'weapon', kind: 'torch', dmg: 12, light: true },
    flint_axe:     { id: 'flint_axe', icon: '🪓', en: 'Flint Hatchet', uk: 'Кремінна Сокира', type: 'weapon', kind: 'axe', axeTier: 1, dmg: 18 },
    bronze_axe:    { id: 'bronze_axe', icon: '🪓', en: 'Bronze Bartka Axe', uk: 'Бронзова Бартка', type: 'weapon', kind: 'axe', axeTier: 2, dmg: 30 },
    stone_pick:    { id: 'stone_pick', icon: '⛏️', en: 'Flint & Stone Pickaxe', uk: 'Кам’яне Кайло', type: 'weapon', kind: 'pick', pickTier: 1, dmg: 15 },
    bronze_pick:   { id: 'bronze_pick', icon: '⛏️', en: 'Bronze Pickaxe', uk: 'Бронзове Кайло', type: 'weapon', kind: 'pick', pickTier: 2, dmg: 26 },
    oak_club:      { id: 'oak_club', icon: '🏏', en: 'Studded Bulava Club', uk: 'Дубова Булава', type: 'weapon', kind: 'melee', dmg: 22 },
    rus_bow:       { id: 'rus_bow', icon: '🏹', en: "Rus' Reflex Bow", uk: 'Лук Русича', type: 'weapon', kind: 'bow', dmg: 28 },
    bronze_sword:  { id: 'bronze_sword', icon: '🗡️', en: 'Bronze Akinak Sword', uk: 'Бронзовий Меч', type: 'weapon', kind: 'sword', dmg: 36 },
    rus_sword:     { id: 'rus_sword', icon: '⚔️', en: 'Kyivan Druzhyna Sword', uk: 'Меч Дружинника', type: 'weapon', kind: 'sword', dmg: 54 },

    // Armor & Shields (Passive or auto-equipped on craft!)
    tryzub_shield: { id: 'tryzub_shield', icon: '🛡️', en: 'Chervlenyi Tryzub Shield', uk: 'Червлений Щит із Тризубом', type: 'shield', blockBonus: 0.85 },
    leather_armor: { id: 'leather_armor', icon: '🦺', en: 'Boar Leather Armor', uk: 'Шкіряний Обладунок (+12 DEF)', type: 'armor', tier: 1, armor: 12 },
    chainmail:     { id: 'chainmail', icon: '⛓️', en: 'Druzhyna Chainmail & Helm', uk: 'Кольчуга і Шолом Русича (+28 DEF)', type: 'armor', tier: 2, armor: 28 },
  };

  // Station requirement: null (anywhere), 'fire' (near Vatra), 'workbench' (near Teslyar Workbench), 'forge' (near Horno Forge)
  const RECIPES = [
    { out: 'hammer', count: 1, station: null, cost: { wood: 3, stone: 2 } },
    { out: 'torch', count: 1, station: null, cost: { wood: 2 } },
    { out: 'flint_axe', count: 1, station: null, cost: { wood: 4, flint: 3 } },
    { out: 'stone_pick', count: 1, station: null, cost: { wood: 4, stone: 5, flint: 2 } },
    { out: 'oak_club', count: 1, station: null, cost: { wood: 5, flint: 2 } },

    // Vatra Campfire Cooking
    { out: 'roasted_meat', count: 1, station: 'fire', cost: { boar_meat: 1 } },
    { out: 'kulish', count: 2, station: 'fire', cost: { boar_meat: 1, mushroom: 2, honey: 1 } },
    { out: 'medovukha', count: 2, station: 'fire', cost: { honey: 2, kalyna: 3 } },

    // Teslyar Workbench Crafting
    { out: 'rus_bow', count: 1, station: 'workbench', cost: { wood: 8, leather: 3 } },
    { out: 'tryzub_shield', count: 1, station: 'workbench', cost: { wood: 8, leather: 2, flint: 3 } },
    { out: 'leather_armor', count: 1, station: 'workbench', cost: { leather: 5, wood: 2 } },

    // Horno Forge Smelting & Smithing
    { out: 'bronze', count: 2, station: 'forge', cost: { copper_ore: 2, wood: 2 } },
    { out: 'steel', count: 2, station: 'forge', cost: { iron_ore: 2, oak_wood: 2 } },
    { out: 'bronze_axe', count: 1, station: 'forge', cost: { bronze: 3, wood: 4 } },
    { out: 'bronze_pick', count: 1, station: 'forge', cost: { bronze: 3, oak_wood: 2 } },
    { out: 'bronze_sword', count: 1, station: 'forge', cost: { bronze: 4, leather: 2 } },
    { out: 'rus_sword', count: 1, station: 'forge', cost: { steel: 5, oak_wood: 3, leather: 2 } },
    { out: 'chainmail', count: 1, station: 'forge', cost: { steel: 6, leather: 3 } },
  ];

  window.RUS_ITEMS = { ITEMS, RECIPES };
})();
