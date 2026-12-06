import React, { useState, useEffect, useRef } from 'react';
import { usePageStore } from '../../../stores/index.store';
import { motion, AnimatePresence, frame as motionFrame, cancelFrame } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Gift, Mail } from 'lucide-react';
import '../../../global.css';

// --- Particle System ---
const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particles: {x: number, y: number, size: number, speedY: number, speedX: number, opacity: number, type: 'star' | 'heart'}[] = [];
    
    const addParticle = (x: number, y: number) => {
      particles.push({
        x, y,
        size: Math.random() * 5 + 2,
        speedY: Math.random() * -1 - 0.5,
        speedX: Math.random() * 2 - 1,
        opacity: 1,
        type: Math.random() > 0.5 ? 'star' : 'heart'
      });
    };
    
    const handleMove = (e: MouseEvent | TouchEvent) => {
      let x, y;
      if ('touches' in e) {
        x = e.touches[0].clientX;
        y = e.touches[0].clientY;
      } else {
        x = e.clientX;
        y = e.clientY;
      }
      if (Math.random() > 0.5) addParticle(x, y);
    };
    
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    
    const drawStar = (cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      let step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
    };

    const drawHeart = (x: number, y: number, width: number, height: number) => {
      ctx.beginPath();
      const topCurveHeight = height * 0.3;
      ctx.moveTo(x, y + topCurveHeight);
      ctx.bezierCurveTo(
        x, y, 
        x - width / 2, y, 
        x - width / 2, y + topCurveHeight
      );
      ctx.bezierCurveTo(
        x - width / 2, y + (height + topCurveHeight) / 2, 
        x, y + (height + topCurveHeight) / 1.5, 
        x, y + height
      );
      ctx.bezierCurveTo(
        x, y + (height + topCurveHeight) / 1.5, 
        x + width / 2, y + (height + topCurveHeight) / 2, 
        x + width / 2, y + topCurveHeight
      );
      ctx.bezierCurveTo(
        x + width / 2, y, 
        x, y, 
        x, y + topCurveHeight
      );
      ctx.closePath();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity -= 0.02;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        if (p.type === 'star') {
          drawStar(p.x, p.y, 5, p.size, p.size/2);
          ctx.fill();
        } else {
          drawHeart(p.x, p.y - p.size/2, p.size, p.size);
          ctx.fill();
        }
        
        if (p.opacity <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
      motionFrame.update(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      cancelFrame(animate);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />;
};


// --- Scene 1: Envelope ---
const Scene1 = () => {
  const { isEnvelopeOpen, openEnvelope, nextScene } = usePageStore();
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex items-center justify-center bg-[#F9C6CF] overflow-hidden"
    >
      <div className="relative w-80 h-60">
        <motion.div 
          className="absolute inset-0 bg-[#FAF0E6] rounded-[8px] shadow-[0_4px_12px_rgba(90,62,54,0.08)] border border-[#E5D8D0] flex items-center justify-center overflow-visible cursor-pointer"
          onClick={openEnvelope}
        >
          {/* Envelope Flap */}
          <motion.div 
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#FAF0E6] origin-top border-b border-[#E5D8D0] z-20"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            animate={{ rotateX: isEnvelopeOpen ? -180 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
          
          {/* Card */}
          <AnimatePresence>
            {isEnvelopeOpen && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: -100, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="absolute w-64 h-80 bg-white rounded-lg shadow-lg flex flex-col items-center justify-center p-6 border border-[#E5D8D0] z-10"
                onClick={(e) => { e.stopPropagation(); nextScene(); }}
              >
                <img src="https://irise-resources-production-us-east-1-972778198637.s3.us-east-1.amazonaws.com/d2d1476dbaa968e14eecfcc351a36628.png" alt="生日蛋糕" style={{ width: '110px', height: '110px', objectFit: 'contain' }} className="mb-4" />
                <h1 className="font-display text-display text-[#5A3E36] mb-4 text-center">Happy<br/>Birthday!</h1>
                <p className="font-zh text-[#B0B8C1] text-body text-center">一份专属于你的惊喜</p>
                <div className="mt-8 text-accent-pink font-bold font-zh">点击继续</div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Envelope Front */}
          <div className="absolute inset-0 z-30 pointer-events-none" style={{
            background: 'linear-gradient(to top right, transparent 49%, rgba(0,0,0,0.05) 50%, transparent 51%), linear-gradient(to top left, transparent 49%, rgba(0,0,0,0.05) 50%, transparent 51%)'
          }} />
          
          {/* Ribbon */}
          {!isEnvelopeOpen && (
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-8 flex justify-center items-center z-40 pointer-events-none">
                <div className="w-full h-2 bg-[#F5C842] absolute" />
                <div className="w-12 h-12 rounded-full border-4 border-[#F5C842] bg-white relative flex justify-center items-center">
                   <div className="w-4 h-4 bg-[#F5C842] rounded-full" />
                </div>
             </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};


// --- Scene 2: Passcode ---
const Scene2 = () => {
  const { passcode, appendPasscode, deletePasscode, nextScene, passcodeError, triggerPasscodeError } = usePageStore();
  const targetPasscode = window.App?.store?.passcode || "1018";
  
  const handleInput = (digit: string) => {
    if (passcode.length < 4) {
      appendPasscode(digit);
    }
  };
  
  useEffect(() => {
    if (passcode.length === 4) {
      if (passcode === targetPasscode) {
        setTimeout(nextScene, 800);
      } else {
        triggerPasscodeError();
      }
    }
  }, [passcode, targetPasscode, nextScene, triggerPasscodeError]);
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, y: -50 }}
      className="absolute inset-0 flex flex-col items-center justify-center pattern-stripes"
    >
      <div className="w-full max-w-[430px] p-8 flex flex-col items-center">
        
        {/* Avatar */}
        <motion.div 
          className="w-24 h-24 rounded-full bg-white shadow-card-subtle border-4 border-[#F9C6CF] mb-8 overflow-hidden flex items-center justify-center relative"
          animate={passcodeError ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="text-4xl text-[#5A3E36]">
            {passcode.length === 4 && !passcodeError ? '✓' : passcodeError ? '✗' : 'Hello'}
          </div>
        </motion.div>
        
        <p className="font-zh text-[#5A3E36] mb-4 bg-white/80 px-4 py-1 rounded-full text-sm shadow-sm border border-[#E5D8D0]">
          [ 输入生日密码 ]
        </p>
        
        {/* Indicators */}
        <motion.div 
          className="flex gap-4 mb-12"
          animate={passcodeError ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          {[0, 1, 2, 3].map(i => (
            <div 
              key={i} 
              className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-colors duration-200 ${
                passcodeError ? 'border-[#F9C6CF] bg-[#F9C6CF]/20' : 
                i < passcode.length ? 'border-[#F5C842] bg-[#F5C842]' : 'border-[#E5D8D0] bg-white'
              }`}
            >
              {i < passcode.length && !passcodeError && (
                 <div className="w-4 h-4 rounded-full bg-white" />
              )}
            </div>
          ))}
        </motion.div>
        
        {/* Keypad */}
        <div className="grid grid-cols-3 gap-6 w-full max-w-[280px]">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <motion.button
              key={num}
              whileTap={{ scale: 0.9, y: 2 }}
              onClick={() => handleInput(num.toString())}
              className="w-16 h-16 rounded-full bg-white shadow-card-subtle text-2xl font-display text-[#5A3E36] flex items-center justify-center border border-[#E5D8D0]"
            >
              {num}
            </motion.button>
          ))}
          <div />
          <motion.button
            whileTap={{ scale: 0.9, y: 2 }}
            onClick={() => handleInput('0')}
            className="w-16 h-16 rounded-full bg-white shadow-card-subtle text-2xl font-display text-[#5A3E36] flex items-center justify-center border border-[#E5D8D0]"
          >
            0
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9, y: 2 }}
            onClick={deletePasscode}
            className="w-16 h-16 rounded-full bg-[#E5D8D0]/30 shadow-card-subtle text-xl flex items-center justify-center border border-[#E5D8D0] text-[#5A3E36]"
          >
            <ChevronLeft />
          </motion.button>
        </div>
        
      </div>
    </motion.div>
  );
};


// --- Scene 3: Reveal ---
const Scene3 = () => {
  const { nextScene } = usePageStore();
  const name = window.App?.store?.birthdayName || "Friend";
  
  useEffect(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#F9C6CF', '#F5C842', '#B2EBD2', '#D4B8E0']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#F9C6CF', '#F5C842', '#B2EBD2', '#D4B8E0']
      });

      if (Date.now() < end) {
        motionFrame.update(frame);
      }
    };
    frame();
    
    const timer = setTimeout(() => {
      // Auto advance or show button
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
        className="text-center z-10"
      >
        <h1 className="font-display text-display text-[#5A3E36] mb-2 leading-tight">
          Happy<br/>Birthday
          <span className="block text-accent-pink mt-2">[{name}]</span>
        </h1>
        <p className="font-serif italic text-xl text-[#B0B8C1] mt-6">
          Chapter 20 begins
        </p>
      </motion.div>
      
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
        onClick={nextScene}
        className="absolute bottom-20 bg-[#F5C842] text-[#5A3E36] font-zh px-8 py-3 rounded-xl border-2 border-white shadow-[2px_2px_0px_#5A3E36] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all z-20"
      >
        打开礼物 →
      </motion.button>
    </motion.div>
  );
};


// --- Scene 4: Hub ---
const Scene4 = () => {
  const { openModal } = usePageStore();
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="absolute inset-0 bg-[#F9C6CF] bg-noise flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Particles (CSS via Scene4 wrapper, actual canvas is global) */}
      
      <div className="absolute top-16 bg-[#F5C842] text-[#5A3E36] font-zh px-6 py-2 rounded shadow-sm border border-white rotate-[-3deg] z-10 flex items-center gap-2">
        <span>[ 你的礼物 ]</span>
      </div>
      
      <div className="relative w-full max-w-[430px] h-[500px] mt-10">
        {/* Album */}
        <button 
          onClick={() => openModal('photos')}
          className="absolute top-10 left-1/2 -translate-x-1/2 w-28 h-28 bg-[#FAF0E6] rounded-xl border-2 border-white shadow-card-subtle flex flex-col items-center justify-center animate-float group hover:shadow-card-hover transition-shadow"
        >
          <div className="mb-2 flex items-center justify-center">
            <img src="https://irise-resources-production-us-east-1-972778198637.s3.us-east-1.amazonaws.com/5b9b67d4292805841d8cf00dc4d77bff.png" alt="拍立得相机" style={{ width: '90px', height: '90px', objectFit: 'contain' }} />
          </div>
          <span className="font-zh text-sm text-[#5A3E36]">相册</span>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#D4B8E0] rounded-full flex items-center justify-center border-2 border-white shadow-sm text-xs text-[#5A3E36]">1</div>
        </button>

        {/* Cake */}
        <button 
          onClick={() => openModal('cake')}
          className="absolute top-1/2 left-8 w-28 h-28 bg-[#FAF0E6] rounded-xl border-2 border-white shadow-card-subtle flex flex-col items-center justify-center animate-float-delayed-1 group hover:shadow-card-hover transition-shadow"
        >
          <div className="text-3xl mb-2 text-[#5A3E36]"><Gift size={32} /></div>
          <span className="font-zh text-sm text-[#5A3E36]">蛋糕</span>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#D4B8E0] rounded-full flex items-center justify-center border-2 border-white shadow-sm text-xs text-[#5A3E36]">2</div>
        </button>

        {/* Letter */}
        <button 
          onClick={() => openModal('letter')}
          className="absolute top-1/2 right-8 w-28 h-28 bg-[#FAF0E6] rounded-xl border-2 border-white shadow-card-subtle flex flex-col items-center justify-center animate-float-delayed-2 group hover:shadow-card-hover transition-shadow"
        >
          <div className="mb-2 flex items-center justify-center">
            <img src="https://irise-resources-production-us-east-1-972778198637.s3.us-east-1.amazonaws.com/2c897dfd834edebe8e3398064bbdcd3b.png" alt="信件文件夹" style={{ width: '90px', height: '90px', objectFit: 'contain' }} />
          </div>
          <span className="font-zh text-sm text-[#5A3E36]">信件</span>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#D4B8E0] rounded-full flex items-center justify-center border-2 border-white shadow-sm text-xs text-[#5A3E36]">3</div>
        </button>
      </div>
    </motion.div>
  );
};


// --- Modals ---

const PhotosModal = () => {
  const { closeModal } = usePageStore();
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const photos = [
    "https://images.unsplash.com/photo-1516962126636-27ad087061cc?w=400&q=80",
    "https://images.unsplash.com/photo-1612547036242-77002603e5aa?w=400&q=80",
    "https://images.unsplash.com/photo-1554304246-e31c1e15e160?w=400&q=80",
    "https://images.unsplash.com/photo-1612863218019-c3a7e0d0f467?w=400&q=80",
    "https://images.unsplash.com/photo-1607827447604-d9a8c439186e?w=400&q=80"
  ];
  
  const scroll = (dir: number) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' });
    }
  };

  return (
    <motion.div 
      initial={{ y: '100%' }} 
      animate={{ y: 0 }} 
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#FAF0E6] z-40 flex flex-col"
    >
      <button onClick={closeModal} className="absolute top-6 right-6 z-50 p-2 bg-white rounded-full shadow-sm border border-[#E5D8D0]">
        <X size={24} color="#5A3E36" />
      </button>
      
      <div className="flex-1 relative overflow-hidden flex items-center">
        {/* String */}
        <div className="absolute top-1/4 w-full h-[2px] bg-[#E5D8D0] shadow-sm z-0" style={{ clipPath: 'ellipse(100% 50px at 50% 0%)' }} />
        
        <button onClick={() => scroll(-1)} className="absolute left-4 z-20 p-3 bg-white/80 backdrop-blur rounded-full shadow-sm">
          <ChevronLeft />
        </button>
        
        <div ref={containerRef} className="w-full flex gap-8 overflow-x-auto snap-x snap-mandatory px-20 py-10 hide-scrollbar z-10 items-start mt-[-20px]">
          {photos.map((src, i) => (
            <motion.div 
              key={i}
              className="snap-center shrink-0 w-64 bg-white p-3 pb-12 rounded-sm shadow-card-hover border border-[#E5D8D0] relative origin-top cursor-pointer"
              style={{ rotate: (i % 2 === 0 ? 1 : -1) * (3 + i) }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 30 }}
              onClick={() => setActivePhoto(i)}
            >
              {/* Clip */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-[#C1A89D] rounded-sm border border-[#5A3E36] shadow-sm" />
              <img src={src} alt="Memory" className="w-full aspect-square object-cover bg-gray-100" />
            </motion.div>
          ))}
        </div>
        
        <button onClick={() => scroll(1)} className="absolute right-4 z-20 p-3 bg-white/80 backdrop-blur rounded-full shadow-sm">
          <ChevronRight />
        </button>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={() => setActivePhoto(null)}
          >
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={photos[activePhoto]} 
              className="w-full max-w-sm bg-white p-4 pb-16 rounded-sm object-cover"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


const CakeModal = () => {
  const { closeModal, blowCandle, blowAllCandles, candlesLit } = usePageStore();
  const allBlown = candlesLit.every(c => !c);
  
  useEffect(() => {
    if (allBlown) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  }, [allBlown]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        blowAllCandles();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [blowAllCandles]);

  return (
    <motion.div 
      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#F9C6CF] pattern-polka z-40 flex flex-col items-center justify-center"
    >
      <button onClick={closeModal} className="absolute top-6 right-6 z-50 p-2 bg-white rounded-full shadow-sm border border-[#E5D8D0]">
        <X size={24} color="#5A3E36" />
      </button>
      
      <AnimatePresence>
        {allBlown && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="absolute top-20 bg-white px-6 py-3 rounded-full shadow-card-subtle font-zh text-[#5A3E36] border-2 border-[#F5C842] z-20"
          >
            🎉 生日快乐！许愿成功！
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mt-20">
        {/* Candles */}
        <div className="absolute -top-12 left-0 w-full flex justify-around px-8 z-10">
          {candlesLit.map((isLit, i) => (
            <div key={i} className="relative cursor-pointer group" onClick={() => blowCandle(i)}>
              {/* Flame */}
              <AnimatePresence>
                {isLit && (
                  <motion.div 
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-6 bg-gradient-to-t from-[#F5C842] to-white rounded-[50%_50%_50%_50%/60%_60%_40%_40%] animate-flicker shadow-[0_0_10px_#F5C842]"
                  />
                )}
              </AnimatePresence>
              {/* Smoke */}
              {!isLit && (
                <motion.div 
                  initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -20, scale: 2 }} transition={{ duration: 1 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-gray-400"
                />
              )}
              {/* Stick */}
              <div className="w-2 h-12 bg-white border border-[#E5D8D0] rounded-t-sm bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,#F9C6CF_4px,#F9C6CF_8px)]" />
            </div>
          ))}
        </div>

        {/* Cake Tiers */}
        <div className="w-48 h-16 bg-[#B2EBD2] rounded-[100px/30px] border-2 border-white shadow-[0_4px_0_rgba(0,0,0,0.05)] mx-auto relative z-0 flex items-center justify-center">
           <div className="w-40 h-8 rounded-[100px/20px] border-b-2 border-white/40" />
        </div>
        <div className="w-64 h-24 bg-white rounded-[120px/40px] -mt-8 border-2 border-[#E5D8D0] shadow-card-subtle relative z-[-1] flex items-center justify-center overflow-hidden pattern-polka">
           <div className="w-56 h-12 rounded-[120px/30px] border-b-4 border-[#F9C6CF]" />
        </div>
      </div>

      <div className="absolute bottom-10 text-[#5A3E36]/60 font-zh text-sm">
        点击蜡烛 或 按空格键全部吹灭
      </div>
    </motion.div>
  );
};


const LetterModal = () => {
  const { closeModal } = usePageStore();
  const [displayedText, setDisplayedText] = useState('');
  const [isSkipped, setIsSkipped] = useState(false);
  
  const content = window.App?.store?.letterContent?.join('\n\n') || "Happy Birthday!";
  const name = window.App?.store?.birthdayName || "Friend";

  useEffect(() => {
    if (isSkipped) {
      setDisplayedText(content);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(content.slice(0, i));
      i++;
      if (i > content.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, [content, isSkipped]);

  return (
    <motion.div 
      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#FAF0E6] z-40 flex flex-col items-center justify-center p-6"
    >
      <button onClick={closeModal} className="absolute top-6 right-6 z-50 p-2 bg-white rounded-full shadow-sm border border-[#E5D8D0]">
        <X size={24} color="#5A3E36" />
      </button>

      <div className="w-full max-w-md h-[80%] bg-white pattern-paper rounded-sm shadow-card-hover border border-[#E5D8D0] p-8 overflow-y-auto relative">
        <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#F9C6CF]/20 to-transparent" />
        
        <h2 className="font-zh text-2xl text-[#5A3E36] mb-8 border-b-2 border-[#D4B8E0] pb-2 inline-block">
          亲爱的 {name}，
        </h2>
        
        <div className="font-serif text-lg leading-loose text-[#5A3E36] whitespace-pre-wrap">
          {displayedText}
          {!isSkipped && displayedText.length < content.length && (
            <span className="inline-block w-2 h-5 bg-[#B2EBD2] ml-1 animate-pulse" />
          )}
        </div>
        
            {displayedText.length === content.length && (
          <div className="mt-12 text-right">
            <span className="font-zh text-[#5A3E36] mr-2">Yours</span>
          </div>
        )}
      </div>

      {!isSkipped && displayedText.length < content.length && (
        <button 
          onClick={() => setIsSkipped(true)}
          className="absolute bottom-8 right-8 bg-[#F5C842] text-[#5A3E36] font-zh px-4 py-2 rounded-lg text-sm shadow-sticker border-2 border-white"
        >
          快进显示
        </button>
      )}
    </motion.div>
  );
};


// --- Main Page ---
export default function WhimsicalBirthday() {
  const { currentScene, activeModal } = usePageStore();
  
  // Seed store data on mount
  useEffect(() => {
     if (window.App?.store) {
        // Zustand initialized with defaults, override safely if needed
     }
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#E5D8D0] flex items-center justify-center font-body antialiased selection:bg-[#F9C6CF] selection:text-[#5A3E36]">
      <div className="relative w-full max-w-[430px] h-full max-h-[932px] bg-white overflow-hidden shadow-2xl">
        
        <Particles />

        <AnimatePresence mode="wait">
          {currentScene === 1 && <Scene1 key="s1" />}
          {currentScene === 2 && <Scene2 key="s2" />}
          {currentScene === 3 && <Scene3 key="s3" />}
          {currentScene === 4 && <Scene4 key="s4" />}
        </AnimatePresence>

        <AnimatePresence>
          {activeModal === 'photos' && <PhotosModal key="m-photos" />}
          {activeModal === 'cake' && <CakeModal key="m-cake" />}
          {activeModal === 'letter' && <LetterModal key="m-letter" />}
        </AnimatePresence>

      </div>
    </div>
  );
}