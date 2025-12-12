
import { NavLink, Category, PetSkin, BuiltInGame } from './types';

// Palette based on the reference image (Jinx style: Hot Pink, Cyan, Acid Green)
export const COLORS = [
  'bg-jinx-pink',
  'bg-jinx-blue',
  'bg-neon-green',
  'bg-purple-500',
  'bg-yellow-400',
  'bg-gray-800',
];

export const CATEGORIES: { id: Category; icon: string }[] = [
  { id: 'ALL', icon: '🔥' },
  { id: 'AI', icon: '🧠' },
  { id: 'DESIGN', icon: '🎨' },
  { id: 'FRONTEND', icon: '💻' },
  { id: 'MEDIA', icon: '🎮' },
  { id: 'TOOLS', icon: '🛠️' },
  { id: 'GAME', icon: '🕹️' },
];

export const PET_SKINS: PetSkin[] = [
  { id: 'girl-white', name: '暴走蓝发', avatarColor: '#00E5FF', description: '蓝发双马尾的疯狂少女' },
  { id: 'girl-pink', name: '粉红魔女', avatarColor: '#FF0055', description: '处于过载状态' },
  { id: 'cat-orange', name: '墨水猫', avatarColor: '#FDBA74', description: '打翻了墨水瓶' },
];

export const BUILT_IN_GAMES: BuiltInGame[] = [
  { id: 'tetris3d', name: '微型积木', description: 'BUILDER', icon: '🧱', color: 'bg-yellow-400' },
  { id: 'snake', name: '贪吃蛇', description: 'CLASSIC', icon: '🐍', color: 'bg-neon-green' },
  { id: 'tictactoe', name: '井字棋', description: 'VS', icon: '❌', color: 'bg-jinx-pink' },
];

export const SEARCH_ENGINES = [
  { id: 'google', name: 'GO', url: 'https://www.google.com/search?q=' },
  { id: 'baidu', name: 'DU', url: 'https://www.baidu.com/s?wd=' },
  { id: 'bilibili', name: 'BILI', url: 'https://search.bilibili.com/all?keyword=' },
  { id: 'github', name: 'GIT', url: 'https://github.com/search?q=' },
];

export const DEFAULT_LINKS: NavLink[] = [
  { id: '1', title: 'Google', url: 'https://www.google.com', color: 'bg-jinx-blue', icon: '🔍', category: 'TOOLS' },
  { id: '2', title: 'GitHub', url: 'https://github.com', color: 'bg-black text-white', icon: '🐙', category: 'FRONTEND' },
  { id: '3', title: 'YouTube', url: 'https://www.youtube.com', color: 'bg-red-600 text-white', icon: '▶️', category: 'MEDIA' },
  { id: '4', title: 'Bilibili', url: 'https://www.bilibili.com', color: 'bg-jinx-pink', icon: '📺', category: 'MEDIA' },
  { id: '5', title: 'Twitter', url: 'https://twitter.com', color: 'bg-blue-400', icon: '🕊️', category: 'MEDIA' },
  { id: '6', title: 'ChatGPT', url: 'https://chat.openai.com', color: 'bg-neon-green', icon: '🧠', category: 'AI' },
  { id: '7', title: 'Figma', url: 'https://www.figma.com', color: 'bg-purple-600 text-white', icon: '🎨', category: 'DESIGN' },
  { id: '8', title: 'Dribbble', url: 'https://dribbble.com', color: 'bg-pink-400', icon: '🏀', category: 'DESIGN' },
];
