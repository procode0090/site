// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import robotImage from "../../src/assets/robot.png"; // Replace with your robot image path
// const FloatingRobot: React.FC = () => {
//   const [isPresented, setIsPresented] = useState(true);
//   const [isMinimized, setIsMinimized] = useState(false);

//   useEffect(() => {
//     // Auto-minimize after the user has had time to read (8 seconds)
//     // Or you can trigger this on scroll
//     const timer = setTimeout(() => {
//       handleMinimize();
//     }, 8000);

//     const handleScroll = () => {
//       if (window.scrollY > 50 && isPresented) {
//         handleMinimize();
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [isPresented]);

//   const handleMinimize = () => {
//     setIsPresented(false);
//     setIsMinimized(true);
//   };

//   return (
//     <>
//       {/* 1. Presentation Backdrop (Blurs the rest of the site) */}
//       <AnimatePresence>
//         {isPresented && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[60] bg-white/60 backdrop-blur-md pointer-events-none"
//           />
//         )}
//       </AnimatePresence>

//       {/* 2. The Robot & Content */}
//       <div className="fixed inset-0 pointer-events-none z-[70]">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8, y: 100 }}
//           animate={
//             isPresented
//               ? { 
//                   opacity: 1, 
//                   scale: 1, 
//                   y: 0, 
//                   x: '-50%', 
//                   left: '50%', 
//                   top: '25%' 
//                 }
//               : { 
//                   opacity: 1, 
//                   scale: 1.5, 
//                   x: 0, 
//                   left: 'auto', 
//                   right: 40, 
//                   top: 'auto', 
//                   bottom: 140 
//                 }
//           }
//           transition={{ type: 'spring', damping: 20, stiffness: 70 }}
//           className="absolute pointer-events-auto flex flex-col items-center"
//         >
//           {/* Robot Image */}
//           <div className="relative">
//             <img 
//               src={robotImage} 
//               alt="AI Assistant"
//               className={`transition-all duration-500 ${isPresented ? 'w-64 h-64' : 'w-48 h-48'}`}
//             />
            
//             {/* Presentation Message Box */}
//             <AnimatePresence>
//               {isPresented && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   className="mt-[-20px] bg-slate-800 text-white p-8 rounded-3xl shadow-2xl border-4 border-orange-500 max-w-lg text-center relative"
//                 >
//                   <h2 className="text-orange-500 font-black text-2xl mb-2 uppercase tracking-tighter">Welcome!</h2>
//                   <p className="text-lg font-medium leading-relaxed">
//                     You've selected the right platform. I am here to solve your technical problems and automate your growth.
//                   </p>
//                   <button 
//                     onClick={handleMinimize}
//                     className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold text-sm transition-all"
//                   >
//                     LET'S MAKE EFFICIENCY REAL
//                   </button>
                  
//                   {/* Bubble Arrow */}
//                   <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-[15px] border-transparent border-b-slate-800"></div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </motion.div>
//       </div>
//     </>
//   );
// };

// export default FloatingRobot;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, ChevronRight, RotateCcw } from 'lucide-react';
import robotImage from "../../src/assets/robot.png"; // Replace with your robot image path

type FlowStage = 'greeting' | 'needs' | 'industry' | 'proposal';

const FloatingRobot: React.FC = () => {
  const [stage, setStage] = useState<FlowStage>('greeting');
  const [selection, setSelection] = useState({ need: '', industry: '' });
  const [isMinimized, setIsMinimized] = useState(false);

  // Custom proposals based on industry + need
  const getProposal = () => {
    const { need, industry } = selection;
    if (industry === 'Restaurant') {
      return `For your ${industry}, I can build a fully automated Order Booking system and a Voice AI Agent to handle reservations 24/7. Shall we start from ${need}?`;
    }
    if (industry === 'Hospital') {
      return `In the ${industry} sector, I specialize in patient management ecosystems and automated appointment scheduling. Perfect for a ${need} project.`;
    }
    return `For your ${industry} Enterprise, I'll implement a custom ERP with AI-driven analytics to scale your ${need} phase.`;
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      <motion.div
        animate={isMinimized 
          ? { x: 0, left: 'auto', right: 30, bottom: 60, scale: 0.7 } 
          : { x: '-50%', left: '50%', top: '20%', scale: 1 }
        }
        className="absolute pointer-events-auto flex flex-col items-center"
      >
        {/* Robot Image */}
        <img 
          src={robotImage} 
          alt="AI Assistant" 
          className="w-64 h-64 cursor-pointer"
          onClick={() => setIsMinimized(!isMinimized)}
        />

        {/* Dynamic Interactive Bubble */}
        {!isMinimized && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 text-white p-6 rounded-3xl border-2 border-orange-500 shadow-2xl w-[350px] -mt-10"
          >
            <AnimatePresence mode="wait">
              {stage === 'greeting' && (
                <motion.div key="g" exit={{ opacity: 0 }}>
                  <p className="font-bold mb-4 italic">"Hello! I am Cogintel AI. To better assist you, what are you looking for today?"</p>
                  <button onClick={() => setStage('needs')} className="w-full bg-orange-600 p-3 rounded-xl font-bold flex justify-between items-center hover:bg-orange-500 transition-all">
                    Start Exploration <ChevronRight size={18} />
                  </button>
                </motion.div>
              )}

              {stage === 'needs' && (
                <motion.div key="n" initial={{ x: 20 }} animate={{ x: 0 }}>
                  <p className="text-sm text-orange-400 font-bold uppercase mb-3">Phase 1: Project Scope</p>
                  <div className="flex flex-col gap-2">
                    {['System from Scratch', 'Apply Automation', 'System Advancement'].map((opt) => (
                      <button 
                        key={opt}
                        onClick={() => { setSelection({...selection, need: opt}); setStage('industry'); }}
                        className="text-left p-3 rounded-lg border border-slate-700 hover:border-orange-500 hover:bg-slate-800 text-sm transition-all"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {stage === 'industry' && (
                <motion.div key="i" initial={{ x: 20 }} animate={{ x: 0 }}>
                  <p className="text-sm text-orange-400 font-bold uppercase mb-3">Phase 2: Your Domain</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['Restaurant', 'Hospital', 'Enterprise', 'E-commerce'].map((ind) => (
                      <button 
                        key={ind}
                        onClick={() => { setSelection({...selection, industry: ind}); setStage('proposal'); }}
                        className="p-3 rounded-lg border border-slate-700 hover:border-orange-500 hover:bg-slate-800 text-xs font-bold transition-all"
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {stage === 'proposal' && (
                <motion.div key="p" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                  <p className="text-orange-400 font-black mb-2 italic">THE COGINTEL SOLUTION:</p>
                  <p className="text-sm leading-relaxed mb-6">{getProposal()}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-orange-600 py-3 rounded-xl font-bold text-xs">Request Detailed Proposal</button>
                    <button onClick={() => setStage('needs')} className="bg-slate-700 p-3 rounded-xl hover:bg-slate-600"><RotateCcw size={16}/></button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default FloatingRobot;