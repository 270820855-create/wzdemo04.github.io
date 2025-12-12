
import React, { useState, useEffect, useRef } from 'react';
import { PetMood, PetSkinId, PetStats } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { useLanguage } from '../contexts/LanguageContext';
import { Heart, Zap, Ghost, Utensils, Gamepad2, Pill, Activity } from 'lucide-react';
import { playSfx } from '../utils/audio';

interface PetProps {
  mood: PetMood;
  setMood: (mood: PetMood) => void;
  skinId: PetSkinId;
  scale: number;
  stats: PetStats;
  onFeed: () => void;
  onPlay: () => void;
  onHeal: () => void;
}

const Pet: React.FC<PetProps> = ({ 
  mood: forcedMood, 
  setMood, 
  skinId, 
  scale,
  stats,
  onFeed,
  onPlay,
  onHeal
}) => {
  const { language, t } = useLanguage();
  const [message, setMessage] = useState<string>('');
  const [showBubble, setShowBubble] = useState(false);
  const [showUI, setShowUI] = useState(false); // Controls stats visibility
  
  // Track previous level to detect level up
  const prevLevelRef = useRef(stats.level);
  
  // Physics & Movement State
  const [isDragging, setIsDragging] = useState(false);
  
  // Robust initial position calculation for mobile/desktop
  const [x, setX] = useState(() => {
    if (typeof window === 'undefined') return 0;
    if (window.innerWidth < 768) {
        return (window.innerWidth / 2) - 200;
    }
    return window.innerWidth - 450;
  });

  const [y, setY] = useState(0); 
  const [direction, setDirection] = useState(1); 
  const [isWalking, setIsWalking] = useState(false);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const walkIntervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPosRef = useRef<{x: number, y: number} | null>(null);

  // Constants
  const isCat = skinId === 'cat-orange';
  const isPinkSkin = skinId === 'girl-pink';

  // --- Derived Mood Logic ---
  const effectiveMood = React.useMemo(() => {
     if (forcedMood !== PetMood.IDLE) return forcedMood;
     
     if (stats.health < 30) return PetMood.SLEEP;
     if (stats.hunger < 30) return PetMood.ANGRY;
     if (stats.happiness < 30) return PetMood.IDLE; // Just bored
     return PetMood.IDLE;
  }, [forcedMood, stats]);

  // --- Helper: Get Messages ---
  const getCurrentMessages = () => {
    return TRANSLATIONS[language].pet[skinId] || TRANSLATIONS['zh-CN'].pet['girl-white'];
  };

  // --- Palette Configuration ---
  const colors = isPinkSkin ? {
    hair: '#FF6699', 
    hairShadow: '#CC3366',
    skin: '#FFF0E5',
    eyes: '#33CCFF',
    clothes: '#222',
    highlight: '#FFF',
    blush: '#FFB6C1',
    acc: '#FFF'
  } : {
    hair: '#00E5FF',
    hairShadow: '#00B2CC',
    skin: '#FFFAFA',
    eyes: '#FF0055',
    clothes: '#1A1A1A',
    highlight: '#FFFFFF',
    blush: '#FFB6C1',
    acc: '#CCFF00'
  };

  // --- Eye Tracking ---
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) * direction; 
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(isCat ? 2 : 2.5, Math.hypot(dx, dy) / 30);
      setEyePosition({ x: Math.cos(angle) * distance, y: Math.sin(angle) * distance });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isCat, direction]);

  // --- Blinking ---
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 4000 + Math.random() * 2000);
    return () => clearInterval(blinkInterval);
  }, []);

  const triggerReaction = (newMood: PetMood, msgCategory: string, duration: number = 3000) => {
    setMood(newMood);
    const msgs = getCurrentMessages()[msgCategory as keyof ReturnType<typeof getCurrentMessages>];
    if (msgs && msgs.length > 0) {
        setMessage(msgs[Math.floor(Math.random() * msgs.length)]);
        setShowBubble(true);
    }
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      setMood(PetMood.IDLE);
      setShowBubble(false);
    }, duration);
  };

  // --- Level Up Detection ---
  useEffect(() => {
      if (stats.level > prevLevelRef.current) {
          triggerReaction(PetMood.LOVE, 'levelup', 4000);
      }
      prevLevelRef.current = stats.level;
  }, [stats.level]);

  // --- AI: Random Walking & Idle Actions ---
  useEffect(() => {
    const planNextMove = () => {
      if (isDragging) return;
      const randomAction = Math.random();
      
      // If hungry or sick, move less
      const moveChance = (stats.health < 30 || stats.hunger < 30) ? 0.2 : 0.5;

      if (randomAction < moveChance) {
        // ... Walking Logic ...
        const screenWidth = window.innerWidth;
        const maxStep = 300; 
        const minStep = 50;
        let step = minStep + Math.random() * (maxStep - minStep);
        if (Math.random() > 0.5) step *= -1;
        
        let targetX = x + step;
        const minX = -100;
        const maxX = screenWidth - 300;
        if (targetX < minX) targetX = minX;
        if (targetX > maxX) targetX = maxX;

        const dist = targetX - x;
        if (Math.abs(dist) < 10) return;

        const duration = Math.abs(dist) * 5; 
        setDirection(dist > 0 ? 1 : -1);
        setIsWalking(true);
        setX(targetX);
        
        setTimeout(() => setIsWalking(false), duration); 
      } else {
        // Idle Behavior: Check for low stats complaints
        setIsWalking(false);
        if (Math.random() > 0.7) { // 30% chance to speak when idle check passes
             if (stats.health < 30) {
                 triggerReaction(PetMood.SLEEP, 'lowHealth');
             } else if (stats.hunger < 30) {
                 triggerReaction(PetMood.ANGRY, 'lowHunger');
             } else if (stats.happiness < 30) {
                 triggerReaction(PetMood.IDLE, 'lowMood');
             } else {
                 triggerReaction(PetMood.IDLE, 'idle');
             }
        }
      }
    };

    const timer = setTimeout(planNextMove, 1500); 
    walkIntervalRef.current = setInterval(planNextMove, 3000 + Math.random() * 3000); 

    return () => {
        clearTimeout(timer);
        if (walkIntervalRef.current) clearInterval(walkIntervalRef.current);
    };
  }, [x, isDragging, stats]); // Trigger on stats change too to potentially complain immediately? No, mostly on interval.

  // --- Dragging Logic ---
  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    lastPosRef.current = { x: clientX, y: clientY };
    triggerReaction(PetMood.SURPRISED, 'surprised');
    playSfx('pet-surprised');
    setShowUI(true); // Show UI on interact
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    handleStart(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    handleStart(e.touches[0].clientX, e.touches[0].clientY);
  };

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
       if (!isDragging || !lastPosRef.current) return;
       const dx = clientX - lastPosRef.current.x;
       const dy = clientY - lastPosRef.current.y;
       setX(prev => prev + dx);
       setY(prev => prev + dy);
       lastPosRef.current = { x: clientX, y: clientY };
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
        if (isDragging) { e.preventDefault(); handleMove(e.touches[0].clientX, e.touches[0].clientY); }
    };
    const onEnd = () => {
      if (isDragging) {
        setIsDragging(false);
        setY(0); 
        lastPosRef.current = null;
        setTimeout(() => setMood(PetMood.IDLE), 500);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchend', onEnd);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  // --- SVG Renderers (Simplified for brevity, logic mostly same) ---
  const renderBubbles = () => (
    <g className="pointer-events-none">
       <circle cx="50" cy="140" r="6" fill={isPinkSkin ? '#FFCCDD' : '#00E5FF'} opacity="0.6" className="animate-float" style={{animationDuration: '3s', animationDelay: '0s'}} />
       <circle cx="160" cy="50" r="4" fill="#FFFFFF" opacity="0.8" className="animate-float" style={{animationDuration: '4s', animationDelay: '1s'}} />
    </g>
  );

  const renderCat = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible drop-shadow-xl">
        {renderBubbles()}
        <g className="animate-wiggle origin-bottom" style={{ transformOrigin: '150px 150px' }}>
             <path d="M140,140 Q170,110 160,80" stroke="#FDBA74" strokeWidth="12" fill="none" strokeLinecap="round" />
        </g>
        <path d="M50,70 L40,30 L80,60 Z" fill="#FDBA74" stroke="black" strokeWidth="3" />
        <path d="M150,70 L160,30 L120,60 Z" fill="#FDBA74" stroke="black" strokeWidth="3" />
        <ellipse cx="100" cy="110" rx="60" ry="55" fill="#FDBA74" stroke="black" strokeWidth="3" />
        <path d="M100,60 L90,75 L110,75 Z" fill="#C2410C" opacity="0.5" />
        <path d="M150,110 L135,105 L135,115 Z" fill="#C2410C" opacity="0.5" />
        <path d="M50,110 L65,105 L65,115 Z" fill="#C2410C" opacity="0.5" />
        <ellipse cx="100" cy="130" rx="30" ry="25" fill="#FFF7ED" opacity="0.8" />
        <g transform="translate(100, 100)">
           {blink || effectiveMood === PetMood.SLEEP ? (
               <g fill="none" stroke="black" strokeWidth="3">
                   <path d="M-25,0 L-15,0" />
                   <path d="M15,0 L25,0" />
               </g>
           ) : effectiveMood === PetMood.HAPPY || effectiveMood === PetMood.LOVE ? (
               <g fill="none" stroke="black" strokeWidth="3">
                   <path d="M-25,5 Q-20,-5 -15,5" />
                   <path d="M15,5 Q20,-5 25,5" />
               </g>
           ) : (
             <g>
               <g transform={`translate(${-20 + eyePosition.x}, ${eyePosition.y})`}>
                   <ellipse cx="0" cy="0" rx="8" ry="10" fill="white" stroke="black" strokeWidth="2" />
                   <circle cx="0" cy="0" r="3" fill="black" />
               </g>
               <g transform={`translate(${20 + eyePosition.x}, ${eyePosition.y})`}>
                   <ellipse cx="0" cy="0" rx="8" ry="10" fill="white" stroke="black" strokeWidth="2" />
                   <circle cx="0" cy="0" r="3" fill="black" />
               </g>
             </g>
           )}
           <path d="M-3,8 L3,8 L0,12 Z" fill="pink" stroke="black" strokeWidth="1" />
           <path d="M-3,12 Q-8,18 -15,14 M3,12 Q8,18 15,14" fill="none" stroke="black" strokeWidth="2" />
        </g>
        {effectiveMood === PetMood.ANGRY && <text x="130" y="60" fontSize="30" fill="red" fontWeight="bold">💢</text>}
        {effectiveMood === PetMood.LOVE && <text x="130" y="60" fontSize="30" fill="#FF69B4">💗</text>}
        {effectiveMood === PetMood.SLEEP && <text x="140" y="70" fontSize="24" fill="#666">Zzz</text>}
    </svg>
  );

  const renderAnimeGirl = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible drop-shadow-xl">
        <defs><filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" result="blur"/><feComposite in="SourceGraphic" in2="blur" operator="over"/></filter></defs>
        {renderBubbles()}
        {!isPinkSkin ? (
           <g stroke="black" strokeWidth="2.5" fill={colors.hair}>
              <path d="M50,80 Q30,120 20,150 Q15,170 30,175 Q45,170 40,150 Q45,120 60,80 Z" />
              <path d="M150,80 Q170,120 180,150 Q185,170 170,175 Q155,170 160,150 Q155,120 140,80 Z" />
              <path d="M60,40 Q100,10 140,40 L140,80 Q100,90 60,80 Z" />
           </g>
        ) : (
           <path d="M55,80 Q40,110 40,130 Q40,150 70,150 L130,150 Q160,150 160,130 Q160,110 145,80 Q150,0 100,0 Q50,0 55,80" fill={colors.hair} stroke="black" strokeWidth="2.5" />
        )}
        {isPinkSkin && <g transform="translate(100, 110)" stroke="black" strokeWidth="2" fill="#FFF"><path d="M-25,10 Q-50,-10 -60,0 Q-50,20 -40,15 Q-50,30 -30,25 Z" /><path d="M25,10 Q50,-10 60,0 Q50,20 40,15 Q50,30 30,25 Z" /></g>}
        <g transform="translate(100, 135)">
           <rect x="-5" y="-25" width="10" height="20" fill={colors.skin} stroke="black" strokeWidth="0" />
           {!isPinkSkin ? (
             <g>
               <path d="M-7,-20 Q-28,-5 -28,40 L-20,40 L-20,10 L20,10 L20,40 L28,40 Q28,-5 7,-20 Z" fill={colors.skin} stroke="black" strokeWidth="2.5" />
               <path d="M-14,-20 L-16,40 L16,40 L14,-20 Q0,-10 -14,-20" fill={colors.clothes} stroke="black" strokeWidth="2.5" />
               <path d="M-8,15 L8,30 M8,15 L-8,30" stroke="#FF0055" strokeWidth="3" opacity="0.9" strokeLinecap="round" />
               <path d="M-26,15 L-22,18 M-26,22 L-22,25" stroke="#00E5FF" strokeWidth="2" opacity="0.7" />
             </g>
           ) : (
             <g>
                <path d="M0,-35 L-45,60 L45,60 Z" fill={colors.clothes} stroke="black" strokeWidth="2.5" />
                <path d="M-8,5 L-15,0 L-8,-5 L8,-5 L15,0 L8,5 Z" fill={colors.acc} stroke="black" strokeWidth="1.5" />
             </g>
           )}
        </g>
        <g transform="translate(100, 95)">
            <path d="M-38,-25 C-42,15 -20,28 0,28 C20,28 42,15 38,-25 Z" fill={colors.skin} stroke="black" strokeWidth="2.5" />
            <ellipse cx="-25" cy="12" rx="6" ry="3" fill={colors.blush} opacity="0.6" />
            <ellipse cx="25" cy="12" rx="6" ry="3" fill={colors.blush} opacity="0.6" />
            {blink || effectiveMood === PetMood.SLEEP ? (
                <g stroke="black" strokeWidth="2.5" fill="none"><path d="M-28,0 Q-20,5 -12,0" /><path d="M12,0 Q20,5 28,0" /></g>
            ) : effectiveMood === PetMood.HAPPY || effectiveMood === PetMood.LOVE ? (
                <g stroke="black" strokeWidth="2.5" fill="none"><path d="M-28,5 Q-20,-5 -12,5" /><path d="M12,5 Q20,-5 28,5" /></g>
            ) : (
                <g>
                   <g transform={`translate(${-22 + eyePosition.x}, ${eyePosition.y})`}><path d="M-14,-9 Q0,-14 14,-9" stroke="black" strokeWidth="2.5" fill="none" /><ellipse cx="0" cy="1" rx="11" ry="13" fill="#FFFFFF" stroke="black" strokeWidth="1.5" /><ellipse cx="0" cy="3" rx="6" ry="8" fill={colors.eyes} /><circle cx="0" cy="3" r="2.5" fill="#111" /><circle cx="-3" cy="-2" r="3" fill="white" /></g>
                   <g transform={`translate(${22 + eyePosition.x}, ${eyePosition.y})`}><path d="M-14,-9 Q0,-14 14,-9" stroke="black" strokeWidth="2.5" fill="none" /><ellipse cx="0" cy="1" rx="11" ry="13" fill="#FFFFFF" stroke="black" strokeWidth="1.5" /><ellipse cx="0" cy="3" rx="6" ry="8" fill={colors.eyes} /><circle cx="0" cy="3" r="2.5" fill="#111" /><circle cx="-3" cy="-2" r="3" fill="white" /></g>
                </g>
            )}
            <g transform="translate(0, 18)">
                {effectiveMood === PetMood.SURPRISED ? <circle r="3" fill="none" stroke="black" strokeWidth="2" /> : effectiveMood === PetMood.HAPPY || effectiveMood === PetMood.LOVE ? <path d="M-4,-2 Q0,4 4,-2" fill="none" stroke="black" strokeWidth="2" /> : <path d="M-3,0 L3,0" stroke="black" strokeWidth="2" strokeLinecap="round" />}
            </g>
            <path d="M-40,-30 Q-45,-10 -35,20 L-30,5 L-20,-10 L-10,5 L0,-15 L10,5 L20,-10 L30,5 L35,20 Q45,-10 40,-30 Q0,-42 -40,-30" fill={colors.hair} stroke="black" strokeWidth="2.5" />
        </g>
        {effectiveMood === PetMood.ANGRY && <text x="130" y="60" fontSize="30" fill="red" fontWeight="bold">💢</text>}
        {effectiveMood === PetMood.LOVE && <text x="130" y="60" fontSize="30" fill="#FF69B4">💗</text>}
        {effectiveMood === PetMood.SLEEP && <text x="140" y="70" fontSize="24" fill="#666">Zzz</text>}
    </svg>
  );

  const StatBar = ({ value, color, icon: Icon, label }: { value: number, color: string, icon: any, label: string }) => (
    <div className="flex items-center gap-2 mb-1">
        <Icon size={14} className="text-black" />
        <div className="flex-1 h-3 bg-white border-2 border-black relative rounded-full overflow-hidden">
            <div 
              className={`absolute inset-0 ${color} transition-all duration-500`} 
              style={{ width: `${value}%` }}
            />
        </div>
    </div>
  );

  return (
    <div 
      ref={containerRef}
      className={`fixed z-[100] flex flex-col items-center select-none pointer-events-none`}
      style={{ 
        left: x, bottom: 0,
        transform: `translate(0, ${y}px) scale(${scale}) scaleX(${direction})`, 
        transformOrigin: 'bottom center', 
        cursor: isDragging ? 'grabbing' : 'grab',
        transition: isDragging ? 'none' : 'left 1s linear, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}
      onMouseEnter={() => setShowUI(true)}
      onMouseLeave={() => setShowUI(false)}
    >
      {/* Speech Bubble */}
      <div 
        className={`
          absolute -top-32 right-12
          bg-white border-[3px] border-black px-4 py-3
          shadow-[4px_4px_0px_rgba(0,0,0,1)]
          font-anime text-lg font-bold text-black whitespace-nowrap z-50
          transition-all duration-300 origin-bottom-right pointer-events-none
          ${showBubble ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-12'}
        `}
        style={{ borderRadius: '20px 20px 5px 20px' }}
      >
        <span style={{ display: 'inline-block', transform: `scaleX(${direction})` }}>{message}</span>
      </div>

      {/* Stats Panel (Doodle Style) */}
      <div 
         className={`
            absolute -left-40 bottom-32 w-32
            bg-white border-[3px] border-black p-3
            shadow-[4px_4px_0_#000] rotate-[-5deg]
            transition-all duration-300 pointer-events-auto
            ${showUI ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'}
         `}
         style={{ transform: `scaleX(${direction})` }} // Counter-flip text
      > 
         <div className="font-anime font-black text-sm mb-2 border-b-2 border-black pb-1 flex justify-between">
            <span>{t('petUI.stats.level')} {stats.level}</span>
            <span className="text-xs text-gray-500">EXP {Math.floor(stats.experience)}</span>
         </div>
         <div style={{ transform: `scaleX(${direction})` }}>
            <StatBar value={stats.hunger} color="bg-orange-400" icon={Utensils} label="HUN" />
            <StatBar value={stats.happiness} color="bg-jinx-pink" icon={Heart} label="HAP" />
            <StatBar value={stats.health} color="bg-green-400" icon={Activity} label="HP" />
         </div>
      </div>

      {/* Pet Character */}
      <div 
         className={`
           relative w-[400px] h-[500px] drop-shadow-2xl pointer-events-auto touch-none
           ${isDragging ? 'animate-bounce' : isWalking ? 'animate-bounce' : 'animate-float'}
           ${stats.health < 30 ? 'grayscale-[0.5]' : ''}
         `}
         style={{ animationDuration: isWalking ? '0.5s' : (stats.health < 30 ? '8s' : '4s') }}
         onMouseDown={handleMouseDown}
         onTouchStart={handleTouchStart}
         onClick={(e) => {
           if (!isDragging) {
                e.stopPropagation();
                triggerReaction(PetMood.HAPPY, 'happy');
                playSfx('pet-happy');
                setShowUI(true);
           }
         }}
      >
         {isCat ? renderCat() : renderAnimeGirl()}
      </div>

       {/* Action Buttons */}
       <div 
         className={`
            absolute bottom-10 flex gap-2 pointer-events-auto
            transition-all duration-300
            ${showUI ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
         `}
         style={{ transform: `scaleX(${direction})` }}
       >
           <button 
             onClick={(e) => { 
               e.stopPropagation(); 
               onFeed();
               triggerReaction(PetMood.HAPPY, 'feed');
             }}
             className="p-2 bg-orange-400 border-2 border-black rounded-full hover:scale-110 transition-transform shadow-[2px_2px_0_#000] hover:-rotate-12"
             title={t('petUI.feed')}
           >
             <Utensils size={20} className="text-white" />
           </button>
           <button 
             onClick={(e) => { 
               e.stopPropagation(); 
               onPlay();
               triggerReaction(PetMood.HAPPY, 'play');
             }}
             className="p-2 bg-jinx-blue border-2 border-black rounded-full hover:scale-110 transition-transform shadow-[2px_2px_0_#000] hover:rotate-12"
             title={t('petUI.play')}
           >
             <Gamepad2 size={20} className="text-black" />
           </button>
           <button 
             onClick={(e) => { 
               e.stopPropagation(); 
               onHeal();
               triggerReaction(PetMood.LOVE, 'heal');
             }}
             className="p-2 bg-green-400 border-2 border-black rounded-full hover:scale-110 transition-transform shadow-[2px_2px_0_#000]"
             title={t('petUI.heal')}
           >
             <Pill size={20} className="text-white" />
           </button>
        </div>
    </div>
  );
};

export default Pet;
