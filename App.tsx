
import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import Pet from './components/Pet';
import SearchBar from './components/SearchBar';
import DoodleCard from './components/DoodleCard';
import AddLinkModal from './components/AddLinkModal';
import SettingsModal from './components/SettingsModal';
import GameCenterModal from './components/GameCenterModal';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { NavLink, PetMood, Category, PetSkinId, GameId } from './types';
import { DEFAULT_LINKS } from './constants';
import { playSfx } from './utils/audio';
import { useLanguage } from './contexts/LanguageContext';
import { usePetSystem } from './hooks/usePetSystem';

const App: React.FC = () => {
  const { t } = useLanguage();
  const [links, setLinks] = useState<NavLink[]>(() => {
    const saved = localStorage.getItem('doodle-links');
    return saved ? JSON.parse(saved) : DEFAULT_LINKS;
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); 
  
  // Temporary mood override for reactions (e.g. deleting a link)
  const [petMood, setPetMood] = useState<PetMood>(PetMood.IDLE);
  
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');
  const [currentPetId, setCurrentPetId] = useState<PetSkinId>('girl-white');
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [searchQuery, setSearchQuery] = useState(''); 

  // Initialize Pet System
  const { stats, feed, play, heal } = usePetSystem(setPetMood);

  const [petScale, setPetScale] = useState<number>(() => {
    const saved = localStorage.getItem('doodle-pet-scale');
    const defaultScale = window.innerWidth < 768 ? 0.6 : 1.0;
    return saved ? parseFloat(saved) : defaultScale;
  });

  useEffect(() => {
    localStorage.setItem('doodle-links', JSON.stringify(links));
  }, [links]);

  useEffect(() => {
    localStorage.setItem('doodle-pet-scale', petScale.toString());
  }, [petScale]);

  const handleAddLink = (newLink: Omit<NavLink, 'id'>) => {
    playSfx('success');
    const link: NavLink = { ...newLink, id: Date.now().toString() };
    setLinks([...links, link]);
    setPetMood(PetMood.HAPPY); 
  };

  const handleDeleteLink = (id: string) => {
    playSfx('delete');
    setLinks(links.filter(l => l.id !== id));
    setPetMood(PetMood.SURPRISED);
  };

  const filteredLinks = links.filter(link => {
    const matchesCategory = activeCategory === 'ALL' || link.category === activeCategory;
    const matchesSearch = link.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="h-[100dvh] flex flex-col font-anime text-gray-800 bg-transparent overflow-hidden">
      <Header 
        onOpenSettings={() => { setIsSettingsOpen(true); playSfx('open'); }} 
        onToggleMenu={() => { setIsMobileMenuOpen(true); playSfx('scribble'); }}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        <div className={`
            fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-out
            md:relative md:translate-x-0 md:z-0 md:w-80 shadow-2xl md:shadow-none
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <Sidebar 
            activeCategory={activeCategory} 
            onSelectCategory={(c) => { setActiveCategory(c); playSfx('click'); setIsMobileMenuOpen(false); }}
            currentPetId={currentPetId}
            onSelectPet={(id) => { setCurrentPetId(id); playSfx('pop'); }}
            onOpenGame={(id) => { setActiveGameId(id); playSfx('open'); setIsMobileMenuOpen(false); }}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        </div>

        <main className="flex-1 overflow-y-auto relative p-4 md:p-8 scroll-smooth w-full bg-gray-50/50">
           <div className="mt-4 md:mt-8">
             <SearchBar onSearchChange={setSearchQuery} />
           </div>

           <div className="max-w-7xl mx-auto pb-40 px-2 md:px-4">
             <div className="mb-10 border-b-4 border-black pb-2 flex items-end justify-between transform rotate-1">
                <h3 className="text-3xl md:text-5xl font-black text-black break-words" style={{ textShadow: '4px 4px 0 #CCFF00' }}>
                  {activeCategory === 'ALL' ? t('app.dashboard') : t(`category.${activeCategory}`)}
                </h3>
                <span className="text-xl font-bold bg-black text-white px-3 py-1 -rotate-2 rough-border-sm">
                   {filteredLinks.length} {t('app.items')}
                </span>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 group/cards">
               {filteredLinks.map((link, index) => (
                 <DoodleCard 
                   key={link.id} 
                   link={link} 
                   onDelete={handleDeleteLink}
                   index={index}
                 />
               ))}

               <button 
                 onClick={() => { setIsModalOpen(true); playSfx('scribble'); }}
                 className="
                   min-h-[180px] rough-border border-dashed border-4 border-gray-400 
                   bg-white/50 hover:bg-white hover:border-black hover:border-solid
                   flex flex-col items-center justify-center 
                   text-gray-400 hover:text-jinx-pink transition-all duration-300 transform
                   group shadow-none hover:shadow-sketch

                   group-hover/cards:scale-95 group-hover/cards:opacity-60 group-hover/cards:blur-[1px]
                   hover:!scale-105 hover:!opacity-100 hover:!blur-none hover:z-20
                 "
               >
                 <Plus size={48} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
                 <span className="text-2xl font-bold mt-2 group-hover:tracking-widest transition-all">{t('app.addNew')}</span>
               </button>
             </div>
             
             {filteredLinks.length === 0 && (
                <div className="text-center py-20 opacity-50">
                    <p className="text-3xl font-black">{t('app.noResults')}</p>
                </div>
             )}
           </div>
        </main>
      </div>

      <Pet 
        mood={petMood} 
        setMood={setPetMood} 
        skinId={currentPetId} 
        scale={petScale} 
        stats={stats}
        onFeed={feed}
        onPlay={play}
        onHeal={heal}
      />

      <AddLinkModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddLink} />
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        links={links} 
        onImport={(l) => { setLinks(l); playSfx('success'); }}
        onReset={() => { setLinks(DEFAULT_LINKS); playSfx('delete'); }}
        petScale={petScale}
        onScaleChange={setPetScale}
      />
      <GameCenterModal gameId={activeGameId} onClose={() => setActiveGameId(null)} />
    </div>
  );
};

export default App;
