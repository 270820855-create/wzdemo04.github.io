
import React from 'react';
import { NavLink } from '../types';
import { Trash2, ExternalLink } from 'lucide-react';
import { playSfx } from '../utils/audio';

interface DoodleCardProps {
  link: NavLink;
  onDelete: (id: string) => void;
  index: number;
}

const DoodleCard: React.FC<DoodleCardProps> = ({ link, onDelete, index }) => {
  // Random rotation for that messy look
  const rotation = React.useMemo(() => Math.floor(Math.random() * 6) - 3, []);

  const handleCardClick = () => {
    playSfx('click');
    window.open(link.url, '_blank');
  };

  return (
    <div 
      onClick={handleCardClick}
      className={`
        relative group rough-border bg-white p-5
        transition-all duration-300 ease-out transform
        border-[3px] border-black
        
        /* Shadow */
        shadow-[4px_4px_0px_#000]
        hover:shadow-[12px_12px_0px_#00E5FF]

        /* Focus Effect Logic */
        group-hover/cards:scale-95 group-hover/cards:opacity-60 group-hover/cards:blur-[1px]
        hover:!scale-110 hover:!opacity-100 hover:!blur-none hover:z-30 hover:-translate-y-2

        flex flex-col justify-between min-h-[180px]
        overflow-visible z-10 cursor-pointer
      `}
      style={{ 
        '--tw-rotate': `${rotation}deg` 
      } as React.CSSProperties}
    >
      {/* Messy Background Scribbles */}
      <div className="absolute inset-0 opacity-5 bg-scribble pointer-events-none group-hover:opacity-10 transition-opacity"></div>
      
      {/* Tape/Tag - Larger font */}
      <div className="absolute -top-4 -right-3 transform rotate-3 z-20">
         <span className={`text-sm font-black px-4 py-1 bg-black text-white rough-border-sm shadow-sm group-hover:bg-jinx-pink transition-colors`}>
           {link.category}
         </span>
      </div>

      <div className="relative z-10 flex justify-between items-start">
        <div className={`
          w-16 h-16 flex items-center justify-center text-4xl
          ${link.color} text-black border-[3px] border-black
          shadow-[3px_3px_0px_#000] rounded-full
          group-hover:shadow-[5px_5px_0px_#000] transition-shadow
        `}>
          {link.icon}
        </div>
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(link.id);
          }}
          className="opacity-0 group-hover:opacity-100 transition-all p-2 text-gray-400 hover:text-red-600 transform hover:scale-125 hover:rotate-12 bg-white border-2 border-black rounded-full shadow-[2px_2px_0_#000]"
        >
          <Trash2 size={20} strokeWidth={3} />
        </button>
      </div>
      
      <div className="relative z-10 mt-6">
        <h3 className="font-anime text-2xl mb-3 text-black leading-tight break-all border-b-2 border-black/10 pb-2 group-hover:border-jinx-blue transition-colors">
          {link.title}
        </h3>
        
        <a 
          href={link.url} 
          target="_blank"
          rel="noreferrer"
          onClick={(e) => {
             e.stopPropagation();
             playSfx('click');
          }}
          className="
            inline-flex items-center gap-2 px-3 py-1
            text-black font-black text-base uppercase tracking-widest
            bg-gray-100 border-2 border-transparent
            group-hover:bg-neon-green group-hover:border-black group-hover:shadow-[2px_2px_0_#000]
            transition-all rounded-md
          "
        >
          LINK <ExternalLink size={14} strokeWidth={4} />
        </a>
      </div>

      {/* Rough Number Stamping */}
      <div className="absolute -bottom-4 -right-2 text-7xl font-black text-black/5 pointer-events-none select-none -rotate-12 font-sans group-hover:text-jinx-pink/10 transition-colors">
        {index + 1}
      </div>
    </div>
  );
};

export default DoodleCard;
