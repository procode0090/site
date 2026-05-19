// import React from 'react';
// import { 
//   Search, 
//   BrainCircuit, 
//   Activity, 
//   Network, 
//   ShieldCheck, 
//   Cpu, 
//   ArrowRight 
// } from 'lucide-react';

// const LandingPage: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-teal-500/30">
      
//       {/* --- Navigation --- */}
//       <nav className="container mx-auto px-6 py-4 flex items-center justify-between border-b border-slate-800/50">
//         <div className="flex items-center gap-2 cursor-pointer">
//           <BrainCircuit className="w-8 h-8 text-teal-400" />
//           <span className="text-xl font-bold tracking-tight">
//             COGINTEL <span className="text-teal-400 font-light">AI</span>
//           </span>
//         </div>
        
//         <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
//           <a href="#services" className="hover:text-teal-400 transition-colors">Services</a>
//           <a href="#computing" className="hover:text-teal-400 transition-colors">Cognitive Computing</a>
//           <a href="#case-studies" className="hover:text-teal-400 transition-colors">Case Studies</a>
//           <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
//         </div>

//         <div className="flex items-center gap-4">
//           <button className="p-2 text-slate-400 hover:text-teal-400 transition-colors">
//             <Search className="w-5 h-5" />
//           </button>
//           <button className="hidden md:block px-5 py-2 text-sm font-medium border border-teal-500/50 text-teal-400 rounded-full hover:bg-teal-500/10 transition-colors">
//             Contact Us
//           </button>
//         </div>
//       </nav>

//       {/* --- Hero Section --- */}
//       <main className="container mx-auto px-6 pt-20 pb-24">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
          
//           {/* Left Column: Typography & CTAs */}
//           <div className="space-y-8 relative z-10">
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-sm font-medium">
//               <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
//               Next-Gen IT Managed Services
//             </div>
            
//             <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
//               Intelligent Systems & <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">
//                 Autonomous Integration
//               </span>
//             </h1>
            
//             <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
//               Unlock efficiency with seamless systems, custom IT solutions, and intelligent workflow automation designed for modern scale.
//             </p>
            
//             <div className="flex flex-wrap items-center gap-4">
//               <button className="px-8 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-full transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] flex items-center gap-2">
//                 Schedule AI Audit <ArrowRight className="w-4 h-4" />
//               </button>
//               <button className="px-8 py-3.5 bg-slate-900 border border-slate-700 hover:border-slate-500 text-white font-medium rounded-full transition-all">
//                 Explore Case Studies
//               </button>
//             </div>
//           </div>

//           {/* Right Column: Visual / Graphic Placeholder */}
//           <div className="relative w-full aspect-square md:aspect-auto md:h-[500px]">
//              {/* Background Glow */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none"></div>
            
//             {/* Mockup Container */}
//             <div className="relative w-full h-full border border-slate-800 bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 shadow-2xl overflow-hidden flex flex-col group">
//                {/* Decorative structural grid background */}
//                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
               
//                <div className="flex-1 relative border border-slate-800/60 rounded-xl bg-slate-950/80 flex items-center justify-center overflow-hidden">
//                   <div className="text-center space-y-4 z-10">
//                     <Activity className="w-16 h-16 text-teal-400/50 mx-auto animate-pulse" />
//                     <p className="text-slate-500 font-mono text-sm tracking-widest uppercase">
//                       [ Interactive 3D Render Area ]
//                     </p>
//                   </div>
                  
//                   {/* Decorative glowing lines to mimic the AI aesthetic */}
//                   <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent"></div>
//                   <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-teal-500/20 to-transparent"></div>
//                </div>
//             </div>
//           </div>
//         </div>

//         {/* --- Solutions Grid --- */}
//         <div className="mt-32">
//           <div className="text-center mb-16">
//             <h2 className="text-teal-400 text-sm font-bold tracking-widest uppercase mb-2">Our Solutions</h2>
//             <p className="text-3xl font-bold text-slate-200">Powering Business Intelligently</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               { title: "Predictive Maintenance", icon: Activity, desc: "Proactive tracking to prevent system downtime." },
//               { title: "AI-Powered Workflows", icon: BrainCircuit, desc: "Streamline operations with smart automation." },
//               { title: "Intelligent IoT Networks", icon: Network, desc: "Connected systems for real-time data flow." },
//               { title: "Custom Agent Development", icon: Cpu, desc: "Bespoke AI agents tailored for your specific tasks." },
//               { title: "AI Security Scaling", icon: ShieldCheck, desc: "Autonomous threat detection and response protocols." },
//               { title: "Legacy System Integration", icon: Network, desc: "Seamlessly bridge older infrastructure with modern AI." }
//             ].map((feature, i) => (
//               <div 
//                 key={i} 
//                 className="group p-6 rounded-2xl bg-slate-900/30 border border-slate-800 hover:bg-slate-800/50 hover:border-teal-500/30 transition-all cursor-default"
//               >
//                 <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
//                   <feature.icon className="w-6 h-6 text-teal-400 opacity-80 group-hover:opacity-100 transition-opacity" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-slate-200 mb-2">{feature.title}</h3>
//                 <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default LandingPage;

// ------------------------------------------------------------------



// import React from 'react';
// import { 
//   Search, 
//   BrainCircuit, 
//   Activity, 
//   Network, 
//   ShieldCheck, 
//   Cpu, 
//   ArrowRight 
// } from 'lucide-react';

// const LandingPage: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-white text-slate-950 font-sans selection:bg-orange-500/30">
      
//       {/* --- Navigation --- */}
//       <nav className="container mx-auto px-6 py-4 flex items-center justify-between border-b border-slate-200/50">
//         <div className="flex items-center gap-2 cursor-pointer">
//           <BrainCircuit className="w-8 h-8 text-orange-500" />
//           <span className="text-xl font-bold tracking-tight">
//             COGINTEL <span className="text-orange-500 font-light">AI</span>
//           </span>
//         </div>
        
//         <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
//           <a href="#services" className="hover:text-orange-500 transition-colors">Services</a>
//           <a href="#computing" className="hover:text-orange-500 transition-colors">Cognitive Computing</a>
//           <a href="#case-studies" className="hover:text-orange-500 transition-colors">Case Studies</a>
//           <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
//         </div>

//         <div className="flex items-center gap-4">
//           <button className="p-2 text-slate-500 hover:text-orange-500 transition-colors">
//             <Search className="w-5 h-5" />
//           </button>
//           <button className="hidden md:block px-5 py-2 text-sm font-medium bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors">
//             Contact Us
//           </button>
//         </div>
//       </nav>

//       {/* --- Hero Section --- */}
//       <main className="container mx-auto px-6 pt-20 pb-24">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
          
//           {/* Left Column: Typography & CTAs */}
//           <div className="space-y-8 relative z-10">
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-sm font-medium">
//               <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
//               Next-Gen IT Managed Services
//             </div>
            
//             <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-950">
//               Intelligent Systems & <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
//                 Autonomous Integration
//               </span>
//             </h1>
            
//             <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
//               Unlock efficiency with seamless systems, custom IT solutions, and intelligent workflow automation designed for modern scale.
//             </p>
            
//             <div className="flex flex-wrap items-center gap-4">
//               <button className="px-8 py-3.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-full transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] flex items-center gap-2">
//                 Schedule AI Audit <ArrowRight className="w-4 h-4" />
//               </button>
//               <button className="px-8 py-3.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-medium rounded-full transition-all">
//                 Explore Case Studies
//               </button>
//             </div>
//           </div>

//           {/* Right Column: Visual / Graphic Placeholder */}
//           <div className="relative w-full aspect-square md:aspect-auto md:h-[500px]">
//              {/* Background Glow */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none"></div>
            
//             {/* Mockup Container */}
//             <div className="relative w-full h-full border border-slate-200 bg-slate-100/40 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-hidden flex flex-col group">
//                {/* Decorative structural grid background */}
//                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
               
//                <div className="flex-1 relative border border-slate-200/60 rounded-xl bg-white/90 flex items-center justify-center overflow-hidden">
//                   <div className="text-center space-y-4 z-10">
//                     <Activity className="w-16 h-16 text-orange-500/50 mx-auto animate-pulse" />
//                     <p className="text-slate-600 font-mono text-sm tracking-widest uppercase">
//                       [ Interactive 3D Render Area ]
//                     </p>
//                   </div>
                  
//                   {/* Decorative glowing lines to mimic the AI aesthetic */}
//                   <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
//                   <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-orange-500/20 to-transparent"></div>
//                </div>
//             </div>
//           </div>
//         </div>

//         {/* --- Solutions Grid --- */}
//         <div className="mt-32">
//           <div className="text-center mb-16">
//             <h2 className="text-orange-600 text-sm font-bold tracking-widest uppercase mb-2">Our Solutions</h2>
//             <p className="text-3xl font-bold text-slate-800">Powering Business Intelligently</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               { title: "Predictive Maintenance", icon: Activity, desc: "Proactive tracking to prevent system downtime." },
//               { title: "AI-Powered Workflows", icon: BrainCircuit, desc: "Streamline operations with smart automation." },
//               { title: "Intelligent IoT Networks", icon: Network, desc: "Connected systems for real-time data flow." },
//               { title: "Custom Agent Development", icon: Cpu, desc: "Bespoke AI agents tailored for your specific tasks." },
//               { title: "AI Security Scaling", icon: ShieldCheck, desc: "Autonomous threat detection and response protocols." },
//               { title: "Legacy System Integration", icon: Network, desc: "Seamlessly bridge older infrastructure with modern AI." }
//             ].map((feature, i) => (
//               <div 
//                 key={i} 
//                 className="group p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-orange-300 transition-all cursor-default"
//               >
//                 <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors">
//                   <feature.icon className="w-6 h-6 text-orange-500 opacity-80 group-hover:opacity-100 transition-opacity" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-slate-800 mb-2">{feature.title}</h3>
//                 <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default LandingPage;



// ---------------------------------------



// import React from 'react';
// import { 
//   Search, 
//   BrainCircuit, 
//   Activity, 
//   Network, 
//   ShieldCheck, 
//   Cpu, 
//   ArrowRight 
// } from 'lucide-react';

// const LandingPage: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-950 font-sans selection:bg-orange-500/30">
      
//       {/* --- Navigation --- */}
//       <nav className="container mx-auto px-6 py-4 flex items-center justify-between border-b border-slate-200/50">
//         <div className="flex items-center gap-2 cursor-pointer">
//           <BrainCircuit className="w-8 h-8 text-orange-500" />
//           <span className="text-xl font-bold tracking-tight text-slate-950">
//             COGINTEL <span className="text-orange-500 font-light">AI</span>
//           </span>
//         </div>
        
//         <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
//           <a href="#services" className="hover:text-orange-500 transition-colors">Services</a>
//           <a href="#computing" className="hover:text-orange-500 transition-colors">Cognitive Computing</a>
//           <a href="#case-studies" className="hover:text-orange-500 transition-colors">Case Studies</a>
//           <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
//         </div>

//         <div className="flex items-center gap-4">
//           <button className="p-2 text-slate-500 hover:text-orange-500 transition-colors">
//             <Search className="w-5 h-5" />
//           </button>
//           <button className="hidden md:block px-5 py-2 text-sm font-medium border border-orange-500/50 text-orange-600 rounded-full hover:bg-orange-500/10 transition-colors">
//             Contact Us
//           </button>
//         </div>
//       </nav>

//       {/* --- Hero Section --- */}
//       <main className="container mx-auto px-6 pt-20 pb-24">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
          
//           {/* Left Column: Typography & CTAs */}
//           <div className="space-y-8 relative z-10">
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-700 text-sm font-medium">
//               <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
//               Next-Gen IT Managed Services
//             </div>
            
//             <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-950">
//               Intelligent Systems & <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
//                 Autonomous Integration
//               </span>
//             </h1>
            
//             <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
//               Unlock efficiency with seamless systems, custom IT solutions, and intelligent workflow automation designed for modern scale.
//             </p>
            
//             <div className="flex flex-wrap items-center gap-4">
//               <button className="px-8 py-3.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-full transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] flex items-center gap-2">
//                 Schedule AI Audit <ArrowRight className="w-4 h-4" />
//               </button>
//               <button className="px-8 py-3.5 bg-slate-100 border border-slate-300 hover:border-slate-500 text-slate-800 font-medium rounded-full transition-all">
//                 Explore Case Studies
//               </button>
//             </div>
//           </div>

//           {/* Right Column: Visual / Graphic Placeholder */}
//           <div className="relative w-full aspect-square md:aspect-auto md:h-[500px]">
//              {/* Background Glow (Lighter Orange) */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none"></div>
            
//             {/* Mockup Container (Lighter Colors) */}
//             <div className="relative w-full h-full border border-slate-200 bg-slate-100/40 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-hidden flex flex-col group">
//                {/* Decorative structural grid background (Lighter Grid) */}
//                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f012_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
               
//                <div className="flex-1 relative border border-slate-200/60 rounded-xl bg-slate-50/80 flex items-center justify-center overflow-hidden">
//                   <div className="text-center space-y-4 z-10">
//                     <Activity className="w-16 h-16 text-orange-400/50 mx-auto animate-pulse" />
//                     <p className="text-slate-500 font-mono text-sm tracking-widest uppercase">
//                       [ Interactive 3D Render Area ]
//                     </p>
//                   </div>
                  
//                   {/* Decorative glowing lines to mimic the AI aesthetic (Orange Glow) */}
//                   <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
//                   <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-orange-500/20 to-transparent"></div>
//                </div>
//             </div>
//           </div>
//         </div>

//         {/* --- Solutions Grid --- */}
//         <div className="mt-32">
//           <div className="text-center mb-16">
//             <h2 className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-2">Our Solutions</h2>
//             <p className="text-3xl font-bold text-slate-800">Powering Business Intelligently</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               { title: "Predictive Maintenance", icon: Activity, desc: "Proactive tracking to prevent system downtime." },
//               { title: "AI-Powered Workflows", icon: BrainCircuit, desc: "Streamline operations with smart automation." },
//               { title: "Intelligent IoT Networks", icon: Network, desc: "Connected systems for real-time data flow." },
//               { title: "Custom Agent Development", icon: Cpu, desc: "Bespoke AI agents tailored for your specific tasks." },
//               { title: "AI Security Scaling", icon: ShieldCheck, desc: "Autonomous threat detection and response protocols." },
//               { title: "Legacy System Integration", icon: Network, desc: "Seamlessly bridge older infrastructure with modern AI." }
//             ].map((feature, i) => (
//               <div 
//                 key={i} 
//                 className="group p-6 rounded-2xl bg-slate-100/30 border border-slate-200 hover:bg-slate-200/50 hover:border-orange-500/30 transition-all cursor-default"
//               >
//                 <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
//                   <feature.icon className="w-6 h-6 text-orange-400 opacity-80 group-hover:opacity-100 transition-opacity" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-slate-800 mb-2">{feature.title}</h3>
//                 <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default LandingPage;




import React, { useState } from 'react';
import { 
  Search, BrainCircuit, Activity, Network, ShieldCheck, 
  Cpu, ArrowRight, Calculator, CheckCircle2, TrendingUp, Clock 
} from 'lucide-react';
import FloatingRobot from '../components/FloatingRobot';

const LandingPage: React.FC = () => {
  const [hours, setHours] = useState<number>(10);
  const hourlyRate = 50; // Average IT cost saved
  const yearlySavings = hours * 52 * hourlyRate;

  return (
    <div className="min-h-screen bg-white text-slate-950 font-sans selection:bg-orange-500/30">
     <FloatingRobot />
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <BrainCircuit className="w-8 h-8 text-orange-500" />
            <span className="text-xl font-bold tracking-tight">
              COGINTEL <span className="text-orange-500 font-light">AI</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#solutions" className="hover:text-orange-500 transition-colors">Solutions</a>
            <a href="#calculator" className="hover:text-orange-500 transition-colors">ROI Tool</a>
            <a href="#process" className="hover:text-orange-500 transition-colors">Our Process</a>
          </div>
          <button className="bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-orange-600 hover:scale-105 transition-all">
            Get Started
          </button>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="container mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3 h-3" /> 2026 Automation Standards
          </div>
          <h1 className="text-6xl font-extrabold leading-[1.1] tracking-tight">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
              Autonomous IT
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            We don't just build software; we build self-operating ecosystems. Integrate AI-driven workflows that learn, adapt, and scale.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-slate-950 text-white rounded-xl font-bold hover:shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2">
              Book a Demo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* --- Interactive ROI Calculator --- */}
        <div id="calculator" className="bg-slate-50 border border-slate-200 p-8 rounded-3xl shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Calculator className="w-24 h-24 text-orange-500" />
          </div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-500" /> Automation ROI Calculator
          </h3>
          <p className="text-sm text-slate-500 mb-6">Estimate yearly savings by automating manual tasks.</p>
          
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Weekly Hours Spent on Manual Data/IT: <span className="text-orange-600">{hours} hrs</span>
          </label>
          <input 
            type="range" min="1" max="100" value={hours} 
            onChange={(e) => setHours(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500 mb-8"
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500 uppercase font-bold">Est. Yearly Savings</p>
              <p className="text-2xl font-black text-orange-500">${yearlySavings.toLocaleString()}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500 uppercase font-bold">Efficiency Boost</p>
              <p className="text-2xl font-black text-slate-900">~{hours * 2}%</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Bento Grid Solutions --- */}
      <section id="solutions" className="bg-slate-50 py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-orange-600 text-sm font-bold uppercase tracking-widest mb-2">Capabilities</h2>
            <p className="text-4xl font-bold">Comprehensive IT Solutions</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Large Card */}
            <div className="md:col-span-2 bg-white p-10 rounded-3xl border border-slate-200 hover:border-orange-300 transition-colors group">
              <BrainCircuit className="w-12 h-12 text-orange-500 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Neural Process Automation</h3>
              <p className="text-slate-600 mb-6">We deploy LLMs that don't just chat—they act. From auto-sorting complex invoices to managing customer support ticket resolution without human intervention.</p>
              <ul className="grid grid-cols-2 gap-3 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> ERP Integration</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> Custom API Bridges</li>
              </ul>
            </div>

            {/* Small Card */}
            <div className="bg-orange-500 p-10 rounded-3xl text-white flex flex-col justify-between group cursor-pointer overflow-hidden relative">
              <div className="relative z-10">
                <ShieldCheck className="w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Autonomous Security</h3>
                <p className="opacity-90">24/7 threat detection that scales as your system grows.</p>
              </div>
              <ArrowRight className="w-8 h-8 self-end group-hover:translate-x-2 transition-transform relative z-10" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-400 rounded-full opacity-20 blur-3xl"></div>
            </div>

            {/* Another Small Card */}
            <div className="bg-white p-10 rounded-3xl border border-slate-200 hover:border-orange-300 transition-colors">
              <Network className="w-10 h-10 text-orange-500 mb-6" />
              <h4 className="text-xl font-bold mb-2">IoT Ecosystems</h4>
              <p className="text-slate-500 text-sm font-medium">Connecting physical hardware to digital intelligence seamlessly.</p>
            </div>

            {/* Medium Card */}
            <div className="md:col-span-2 bg-slate-900 p-10 rounded-3xl text-white">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <Cpu className="w-10 h-10 text-orange-400 mb-4" />
                    <h4 className="text-2xl font-bold">Custom Agent Development</h4>
                    <p className="text-slate-400 mt-2">Bespoke digital workers for your specific niche.</p>
                  </div>
                  <button className="bg-white text-slate-950 px-6 py-3 rounded-xl font-bold whitespace-nowrap">View Case Studies</button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- The Roadmap / Process Section --- */}
      <section id="process" className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black">How We Scale You</h2>
        </div>
        <div className="max-w-4xl mx-auto space-y-12">
          {[
            { step: "01", title: "Diagnostic Audit", desc: "We analyze your existing stack to find manual bottlenecks and data leaks." },
            { step: "02", title: "Architecture Design", desc: "We map out a custom integration plan that connects your tools via secure APIs." },
            { step: "03", title: "Deployment & Training", desc: "We roll out the automation and train your team (or the AI) to manage it." },
            { step: "04", title: "Continuous Evolution", desc: "Our systems learn from your data to become more efficient every single day." }
          ].map((item, index) => (
            <div key={index} className="flex gap-8 items-start group">
              <div className="text-4xl font-black text-orange-100 group-hover:text-orange-500 transition-colors duration-500">{item.step}</div>
              <div className="pt-2">
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- Footer CTA --- */}
      <footer className="bg-slate-950 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to automate your growth?</h2>
          <p className="text-slate-400 mb-10 max-w-md mx-auto">Join forward-thinking companies using Cogintel to handle their complex IT needs.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input type="email" placeholder="Enter your business email" className="bg-slate-900 border border-slate-800 px-6 py-4 rounded-xl w-full md:w-80 focus:outline-none focus:border-orange-500 transition-colors" />
            <button className="bg-orange-500 px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-all">Get Free Proposal</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;