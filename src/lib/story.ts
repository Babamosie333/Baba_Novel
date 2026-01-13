import { backgroundFiles } from "./backgroundFiles";

export interface Choice {
  label: string;
  icon: string;
  next: number;
  stat: "strength" | "magic" | "agility";
  levelUp?: boolean;
}

export interface Scene {
  id: number;
  bg: string;
  hero: string;
  text: string;
  choices: Choice[];
}

// Hero sprite cycle (add more in public/characters/ for variety)
const heroSprites = [
  "/characters/hero-start.png",    // Lv1-2
  "/characters/hero-lv2.png",       // Lv2-3
  "/characters/hero-lv3.png",       // Lv3-4
  "/characters/hero-lv4.png",       // Lv4-5
  "/characters/hero-lv5.png",       // Lv5+
];

// Helper: Generate hero sprite based on scene progression
function getHeroSprite(index: number): string {
  const spriteIndex = Math.floor(index / 25) % heroSprites.length;
  return heroSprites[spriteIndex];
}

// Helper: Generate story text based on image filename
function generateStoryText(index: number, filename: string): string {
  const name = filename.replace(/^\/backgrounds\//, '').replace(/\.(png|jpg|jpeg)$/i, '');
  const keywords = name.toLowerCase();
  
  // Detect scene type from filename
  if (keywords.includes('truck') || keywords.includes('road') || index === 0) {
    return '🚚 REINCARNATION! Truck crashes into you on Earth. Everything goes black... You wake in a fantasy world called Eldoria as Level 1 adventurer! Your isekai journey begins!';
  }
  if (keywords.includes('alley')) {
    if (keywords.includes('night')) {
      return `🌃 DARK ALLEY! Shadows dance on brick walls. Mysterious figures lurk in corners. Choose your path carefully through this dangerous shortcut!`;
    }
    return `🏙️ CITY ALLEY! Narrow passage between tall buildings. Sunlight barely reaches the ground. A shortcut... or a trap?`;
  }
  if (keywords.includes('bathroom')) {
    return `🚿 MYSTERIOUS BATHROOM! An elegant bathroom in an abandoned mansion. Mirror reflects something strange... Magic portal hidden here?`;
  }
  if (keywords.includes('bedroom')) {
    if (keywords.includes('night')) {
      return `🌙 MOONLIT BEDROOM! Peaceful room with soft sheets. But midnight brings danger. Rest or investigate the strange sounds?`;
    }
    return `🛏️ COZY BEDROOM! Safe haven to recover. Sunlight streams through windows. Time to rest or prepare for next adventure?`;
  }
  if (keywords.includes('big_house') || keywords.includes('house')) {
    return `🏠 MYSTERIOUS MANSION! Grand estate looms before you. Wealthy or cursed? Secrets hide within these walls. Enter or bypass?`;
  }
  if (keywords.includes('bridge')) {
    return `🌉 ANCIENT BRIDGE! Stone arches span a rushing river below. Troll guards the crossing. Pay toll, fight, or swim?`;
  }
  if (keywords.includes('bus_stop')) {
    return `🚏 BUS STOP! Modern world meets fantasy. A dimensional rift? Other-worlders gather here. Strange place for adventurers...`;
  }
  if (keywords.includes('castle')) {
    if (keywords.includes('dark') || keywords.includes('night') || keywords.includes('storm')) {
      return `🏰 DEMON CASTLE! Lightning strikes dark towers. Evil aura pulses from stone walls. Final battle awaits inside!`;
    }
    return `👑 ROYAL CASTLE! Magnificent fortress of the kingdom. Banners wave proudly. You've earned audience with nobility!`;
  }
  if (keywords.includes('city') || keywords.includes('town')) {
    return `🏙️ BUSTLING CITY! Merchants shout, crowds flow, buildings tower. Heart of civilization. Opportunities and dangers everywhere!`;
  }
  if (keywords.includes('classroom') || keywords.includes('school')) {
    return `📚 MAGIC ACADEMY! Desks and chalkboards... but glowing runes cover walls. Learn spells or skip class for adventure?`;
  }
  if (keywords.includes('cliff')) {
    return `⛰️ CLIFF EDGE! Dizzying drop to jagged rocks below. Breathtaking view of the realm. Risky shortcut or scenic route?`;
  }
  if (keywords.includes('corridor') || keywords.includes('hallway')) {
    return `🚪 ENDLESS CORRIDOR! Doors line both sides. Each leads to different fate. Which portal calls to you?`;
  }
  if (keywords.includes('dungeon') || keywords.includes('prison')) {
    return `⛓️ DARK DUNGEON! Chains rattle. Stone walls drip moisture. Prisoners whisper secrets. Free them or interrogate?`;
  }
  if (keywords.includes('farm') || keywords.includes('field')) {
    return `🌾 PEACEFUL FARMLAND! Golden wheat sways in breeze. Farmers wave friendly greetings. Rest stop or goblin ambush in disguise?`;
  }
  if (keywords.includes('forest')) {
    if (keywords.includes('night') || keywords.includes('dark')) {
      return `🌲 DARK FOREST! Moonlight barely penetrates thick canopy. Wolf howls echo. Ancient magic pulses from trees. Danger awaits!`;
    }
    return `🌳 ENCHANTED FOREST! Sunlight filters through leaves. Birds sing peacefully. But elves watch from shadows... friend or foe?`;
  }
  if (keywords.includes('gate') || keywords.includes('entrance')) {
    return `🚪 MASSIVE GATE! Iron-bound doors tower overhead. Kingdom entrance or dungeon portal? Guards question all who approach!`;
  }
  if (keywords.includes('grassland') || keywords.includes('meadow') || keywords.includes('plains')) {
    return `🌾 ROLLING PLAINS! Endless grass stretches to horizon. Peaceful... but exposed. Bandits love ambushing travelers here!`;
  }
  if (keywords.includes('hospital')) {
    return `🏥 HEALING TEMPLE! White halls echo with footsteps. Clerics mend wounds with magic. Rest and recover... if you can afford it!`;
  }
  if (keywords.includes('lake') || keywords.includes('pond')) {
    return `🌊 CRYSTAL LAKE! Water sparkles like diamonds. Peaceful surface... but merfolk and serpents lurk below. Drink or dive?`;
  }
  if (keywords.includes('library')) {
    return `📚 ANCIENT LIBRARY! Towering shelves overflow with dusty tomes. Forbidden knowledge awaits. But the librarian is a powerful wizard...`;
  }
  if (keywords.includes('market') || keywords.includes('shop')) {
    return `🛒 BAZAAR! Colorful stalls overflow with goods. Spices, weapons, potions, magic items. Haggle hard or get robbed!`;
  }
  if (keywords.includes('mountain') || keywords.includes('volcano') || keywords.includes('peak')) {
    return `⛰️ VOLCANIC MOUNTAIN! Ground trembles. Lava flows glow red. Dragon roars echo from summit. Legendary battle awaits!`;
  }
  if (keywords.includes('office')) {
    return `💼 GUILD OFFICE! Quest board overflows with requests. Receptionists assign missions. Choose your next adventure here!`;
  }
  if (keywords.includes('park')) {
    return `🌳 PUBLIC PARK! Families picnic. Children play. Peaceful sanctuary... or secret meeting place for thieves' guild?`;
  }
  if (keywords.includes('restaurant') || keywords.includes('tavern') || keywords.includes('bar')) {
    return `🍺 LIVELY TAVERN! Ale flows freely. Adventurers swap tales. Brawls break out nightly. Gather info or start trouble!`;
  }
  if (keywords.includes('river')) {
    return `🌊 RUSHING RIVER! Current strong enough to sweep you away. Bridge washed out. Swim, build raft, or find another route?`;
  }
  if (keywords.includes('road') || keywords.includes('path')) {
    return `🛤️ WINDING ROAD! Dirt path cuts through wilderness. Merchant caravans travel here... and bandits raid them. Stay alert!`;
  }
  if (keywords.includes('rooftop') || keywords.includes('roof')) {
    return `🏙️ HIGH ROOFTOP! City sprawls below. Wind howls. Thieves and assassins meet here. Parkour escape or confront pursuers?`;
  }
  if (keywords.includes('ruins') || keywords.includes('temple') || keywords.includes('ancient')) {
    return `🏛️ ANCIENT RUINS! Crumbling pillars. Moss-covered stone. Magic runes glow faintly. Treasure and traps await brave explorers!`;
  }
  if (keywords.includes('shrine')) {
    return `⛩️ SACRED SHRINE! Divine presence radiates from altar. Gods listen to prayers here. Offer tribute for blessings... or steal and face wrath!`;
  }
  if (keywords.includes('sky')) {
    return `☁️ FLOATING PLATFORM! Magic keeps this island aloft. Clouds drift past. Dragons soar nearby. Breathtaking but dangerous!`;
  }
  if (keywords.includes('stairs') || keywords.includes('staircase')) {
    return `🪜 SPIRAL STAIRCASE! Endless steps wind upward into darkness. Each landing brings new challenge. Climb to unknown destiny!`;
  }
  if (keywords.includes('station') || keywords.includes('train')) {
    return `🚂 STATION PLATFORM! Steam trains arrive carrying supplies... and mysterious passengers. Dimension hopping transport hub!`;
  }
  if (keywords.includes('street')) {
    return `🏙️ COBBLESTONE STREET! Market stalls line both sides. Crowds jostle and shove. Pickpockets thrive here. Watch your coin purse!`;
  }
  if (keywords.includes('tower')) {
    return `🗼 WIZARD'S TOWER! Stone spire pierces clouds. Magic crackles in air. Archmage awaits at top. Climb for knowledge... or doom!`;
  }
  if (keywords.includes('underground')) {
    return `⚫ UNDERGROUND CAVERN! No sunlight reaches here. Glowing mushrooms provide eerie light. Strange creatures dwell in depths!`;
  }
  if (keywords.includes('village')) {
    return `🏘️ SMALL VILLAGE! Thatched roofs. Friendly farmers. Children play. Peaceful... but monsters raid at night. Defend or flee?`;
  }
  if (keywords.includes('warehouse')) {
    return `📦 STORAGE WAREHOUSE! Crates and barrels stacked high. Smuggled goods? Thieves' hideout? Investigate or leave quickly!`;
  }
  if (keywords.includes('waterfall')) {
    return `💦 THUNDERING WATERFALL! Rainbow mists spray. Hidden cave behind water? Treasure or monster lair? Risk the climb!`;
  }
  if (keywords.includes('beach') || keywords.includes('ocean') || keywords.includes('sea')) {
    return `🌊 COASTAL SHORE! Waves crash on sand. Ships sail distant horizon. Pirates, merfolk, and sea monsters lurk nearby!`;
  }
  if (keywords.includes('snow') || keywords.includes('ice') || keywords.includes('winter')) {
    return `❄️ FROZEN WASTELAND! Blizzard howls. Ice everywhere. Frost giants roam. Only the strong survive this harsh climate!`;
  }
  
  // Generic fallback
  return `🗺️ Scene ${index + 1}: You arrive at ${name.replace(/_/g, ' ')}. The air crackles with magic. New challenges and allies await. What path will you choose?`;
}

// Helper: Generate choices with smart branching
function generateChoices(currentIndex: number, totalScenes: number): Choice[] {
  const isEarly = currentIndex < 20;
  const isMid = currentIndex >= 20 && currentIndex < 80;
  const isLate = currentIndex >= 80 && currentIndex < 120;
  const isEndgame = currentIndex >= 120;
  
  // Early game: 3 choices, simple branches
  if (isEarly) {
    return [
      {
        label: '⚔️ Attack with sword',
        icon: '⚔️',
        next: Math.min(currentIndex + 1, totalScenes - 1),
        stat: 'strength',
        levelUp: currentIndex % 5 === 0,
      },
      {
        label: '🔥 Cast magic',
        icon: '🔥',
        next: Math.min(currentIndex + 2, totalScenes - 1),
        stat: 'magic',
        levelUp: currentIndex % 7 === 0,
      },
      {
        label: '🗡️ Sneak ahead',
        icon: '🗡️',
        next: Math.min(currentIndex + 3, totalScenes - 1),
        stat: 'agility',
      },
    ];
  }
  
  // Mid game: More complex choices
  if (isMid) {
    return [
      {
        label: '⚔️ Fight head-on',
        icon: '⚔️',
        next: Math.min(currentIndex + 5, totalScenes - 1),
        stat: 'strength',
        levelUp: true,
      },
      {
        label: '✨ Use powerful spell',
        icon: '✨',
        next: Math.min(currentIndex + 7, totalScenes - 1),
        stat: 'magic',
        levelUp: true,
      },
      {
        label: '🤝 Seek allies',
        icon: '🤝',
        next: Math.min(currentIndex + 4, totalScenes - 1),
        stat: 'agility',
      },
      {
        label: '🔍 Investigate',
        icon: '🔍',
        next: Math.min(currentIndex + 6, totalScenes - 1),
        stat: 'magic',
      },
    ];
  }
  
  // Late game: Strategic choices
  if (isLate) {
    return [
      {
        label: '🐉 Challenge dragon',
        icon: '🐉',
        next: Math.min(currentIndex + 10, totalScenes - 1),
        stat: 'strength',
        levelUp: true,
      },
      {
        label: '👹 Hunt demon lord',
        icon: '👹',
        next: Math.min(currentIndex + 8, totalScenes - 1),
        stat: 'magic',
        levelUp: true,
      },
      {
        label: '🏰 Storm castle',
        icon: '🏰',
        next: Math.min(currentIndex + 12, totalScenes - 1),
        stat: 'agility',
        levelUp: true,
      },
    ];
  }
  
  // Endgame: Final boss choices
  return [
    {
      label: '⚡ ULTIMATE STRIKE',
      icon: '⚡',
      next: totalScenes - 1,
      stat: 'strength',
      levelUp: true,
    },
    {
      label: '🌟 DIVINE MAGIC',
      icon: '🌟',
      next: totalScenes - 2,
      stat: 'magic',
      levelUp: true,
    },
  ];
}

// Generate all scenes dynamically from backgroundFiles
export const scenes: Scene[] = backgroundFiles.map((bg, index) => {
  const filename = bg;
  return {
    id: index,
    bg: bg,
    hero: getHeroSprite(index),
    text: generateStoryText(index, filename),
    choices: generateChoices(index, backgroundFiles.length),
  };
});

// OVERRIDE Scene 0 with perfect truck/alley scene
if (scenes.length > 0) {
  scenes[0] = {
    id: 0,
    bg: '/backgrounds/alley_afternoon.png',
    hero: '/characters/hero-start.png',
    text: '🚚 REINCARNATION! Truck crashes into you on Earth. Everything goes black... You wake in a fantasy world called Eldoria as Level 1 adventurer! Your isekai journey begins NOW!',
    choices: [
      { label: '⚔️ Attack with sword', icon: '⚔️', next: 1, stat: 'strength', levelUp: true },
      { label: '🔥 Cast magic', icon: '🔥', next: 2, stat: 'magic', levelUp: true },
      { label: '🗡️ Sneak ahead', icon: '🗡️', next: 3, stat: 'agility' },
    ]
  };
}

// SPECIAL ENDINGS: Override last 5 scenes with hand-crafted endings
const totalScenes = scenes.length;

if (totalScenes > 5) {
  // Victory Ending 1: Dragon Slayer King
  scenes[totalScenes - 1] = {
    id: totalScenes - 1,
    bg: scenes[totalScenes - 1].bg,
    hero: '/characters/hero-lv5.png',
    text: '🐉👑 DRAGON SLAYER KING ENDING! You stand atop the dragon\'s corpse. Eldoria crowns you immortal hero. Legends will sing your name for eternity! 🏆',
    choices: [],
  };

  // Victory Ending 2: Divine Ascension
  scenes[totalScenes - 2] = {
    id: totalScenes - 2,
    bg: scenes[totalScenes - 2].bg,
    hero: '/characters/hero-lv5.png',
    text: '✨⚡ DIVINE HERO ENDING! Gods grant you immortality. You transcend mortality, becoming a deity! The world is saved by your ultimate power! 🌟',
    choices: [],
  };

  // Victory Ending 3: Peaceful Ruler
  scenes[totalScenes - 3] = {
    id: totalScenes - 3,
    bg: scenes[totalScenes - 3].bg,
    hero: '/characters/hero-lv5.png',
    text: '👑🕊️ PEACEFUL KING ENDING! You unite all races—humans, elves, dwarves. Eternal peace reigns. You retire to a quiet life, honored forever! 🏰',
    choices: [],
  };

  // Bad Ending 1: Demon Corruption
  scenes[totalScenes - 4] = {
    id: totalScenes - 4,
    bg: scenes[totalScenes - 4].bg,
    hero: '/characters/hero-defeated.png',
    text: '👹💀 DARK OVERLORD ENDING! Demon magic corrupts your soul. You become the new demon lord. Eldoria falls into eternal darkness... 🌑',
    choices: [],
  };

  // Bad Ending 2: Defeat
  scenes[totalScenes - 5] = {
    id: totalScenes - 5,
    bg: scenes[totalScenes - 5].bg,
    hero: '/characters/hero-defeated.png',
    text: '💀⚔️ FALLEN HERO ENDING! You fought bravely but fell in battle. Your name fades into history... Press restart to try again! 🔄',
    choices: [],
  };
}

console.log(`✅ Generated ${scenes.length} total scenes from ${backgroundFiles.length} backgrounds!`);
