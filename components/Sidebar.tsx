
import React from 'react';
import { CATEGORIES, PET_SKINS, BUILT_IN_GAMES } from '../constants';
import { Category, PetSkinId, GameId } from '../types';
import { Smile, Gamepad2, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  currentPetId: PetSkinId;
  onSelectPet: (id: PetSkinId) => void;
  onOpenGame: (id: GameId) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeCategory, 
  onSelectCategory,
  currentPetId,
  onSelectPet,
  onOpenGame,
  onClose
}) => {
  const { t } = useLanguage();

  return (
    <aside className="w-full h-full flex flex-col p-6 border-r-4 border-black bg-white relative overflow-y-auto">
      {/* Background noise */}
      <div className="absolute inset-0 bg-scribble opacity-20 pointer-events-none"></div>

      {/* Mobile Close Button */}
      <button 
        onClick={onClose}
        className="md:hidden absolute top-4 right-4 p-2 bg-black text-white rounded-full hover:rotate-90 transition-transform z-50 shadow-[2px_2px_0_#CCFF00] border-2 border-white"
      >
        <X size={24} />
      </button>

      {/* Header */}
      <div className="mb-8 px-2 relative z-10 transform -rotate-1 mt-4 md:mt-0">
        <h2 className="font-anime text-5xl text-black drop-shadow-[3px_3px_0_#FF0055]">
          {t('menu.title')}
        </h2>
        <div className="h-3 bg-black w-32 mt-1 rough-border-sm bg-jinx-blue skew-x-12"></div>
      </div>
      
      <nav className="space-y-4 mb-10 relative z-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`
              w-full text-left px-5 py-3 font-anime text-xl transition-all duration-200
              flex items-center gap-4 border-2 rough-border-sm
              ${activeCategory === cat.id 
                ? 'bg-black text-white shadow-[5px_5px_0px_#CCFF00] -translate-y-1 rotate-1 scale-105 z-10' 
                : 'bg-white text-gray-700 border-black hover:bg-jinx-pink hover:text-white hover:shadow-[4px_4px_0_#000] hover:-rotate-1'
              }
            `}
          >
            <span className="text-2xl filter drop-shadow-md">{cat.icon}</span>
            <span className="font-bold tracking-widest">{t(`category.${cat.id}`)}</span>
          </button>
        ))}
      </nav>

      {/* Arcade */}
      <div className="mb-8 relative z-10">
         <div className="flex items-center gap-2 mb-6 px-2 text-black border-b-2 border-black pb-2">
           <Gamepad2 size={28} strokeWidth={2.5} />
           <h3 className="font-anime text-3xl font-black">{t('menu.arcade')}</h3>
         </div>
         <div className="space-y-4">
            {BUILT_IN_GAMES.map(game => (
              <button
                key={game.id}
                onClick={() => onOpenGame(game.id)}
                className={`
                  w-full relative overflow-visible
                  bg-white border-2 border-black p-4
                  text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0_#00E5FF]
                  rough-border-sm group
                `}
              >
                 <div className="absolute inset-0 bg-scribble opacity-10"></div>
                 <div className="flex justify-between items-center relative z-10">
                    <span className="text-3xl group-hover:scale-125 transition-transform">{game.icon}</span>
                    <span className="font-anime font-black text-black text-xl group-hover:text-jinx-blue">{game.name}</span>
                 </div>
              </button>
            ))}
         </div>
      </div>

      {/* Pet Switch */}
      <div className="mt-auto pt-6 border-t-4 border-black border-dashed relative z-10">
        <div className="flex items-center gap-2 mb-4 text-black">
          <Smile size={28} strokeWidth={2.5} />
          <h3 className="font-anime text-3xl font-black">{t('menu.partner')}</h3>
        </div>
        
        <div className="flex gap-4 justify-center flex-wrap">
          {PET_SKINS.map((skin) => (
            <button
              key={skin.id}
              onClick={() => onSelectPet(skin.id)}
              className={`
                w-14 h-14 rounded-full border-[3px] border-black transition-all overflow-hidden
                ${currentPetId === skin.id 
                  ? 'ring-4 ring-jinx-pink ring-offset-2 scale-110 shadow-[0_0_10px_#FF0055]' 
                  : 'hover:scale-110 opacity-80 hover:opacity-100 hover:shadow-[3px_3px_0_#000]'
                }
              `}
              style={{ backgroundColor: skin.avatarColor }}
              title={skin.name}
            />
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
