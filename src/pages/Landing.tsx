import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import { motion, useScroll, useTransform } from 'motion/react';
import { Leaf, Map as MapIcon, BrainCircuit, Network, TrendingUp, ShieldCheck, Activity, LineChart, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Landing() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Framer motion scroll setup for Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const yDashboard = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yBg = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useGSAP(() => {
    // 1. Text Reveal Animation
    const heroTitle = new SplitType('.hero-title', { types: 'lines,words' });
    
    const tl = gsap.timeline();
    
    tl.fromTo('.hero-badge', 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power4.out", delay: 0.2 }
    )
    .fromTo(heroTitle.words, 
      { opacity: 0, y: 30, rotateX: -20 },
      { opacity: 1, y: 0, rotateX: 0, stagger: 0.05, duration: 1.2, ease: "power4.out" },
      "-=0.6"
    )
    .fromTo('.hero-desc',
      { opacity: 0, filter: 'blur(10px)', y: 20 },
      { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo('.hero-cta',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "-=0.6"
    )
    .fromTo('.dashboard-mockup',
      { opacity: 0, y: 60, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "power4.out" },
      "-=0.8"
    );

    // 2. Animated Blob Backgrounds
    gsap.to('.blob-1', {
      x: 'random(-50, 50)', y: 'random(-50, 50)',
      rotation: 'random(-45, 45)',
      duration: 10, ease: 'sine.inOut', repeat: -1, yoyo: true
    });
    
    gsap.to('.blob-2', {
      x: 'random(-50, 50)', y: 'random(-50, 50)',
      rotation: 'random(-45, 45)',
      duration: 12, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: -5
    });

    // 3. Scroll Journey SVG Path
    const path = document.querySelector('.journey-path') as SVGPathElement;
    if (path) {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-section",
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1
        }
      });
    }

    // 4. Story Section Reveal
    gsap.utils.toArray('.story-node').forEach((node: any, i) => {
      gsap.fromTo(node, 
        { opacity: 0, x: i % 2 === 0 ? -50 : 50, filter: 'blur(10px)' },
        { 
          opacity: 1, x: 0, filter: 'blur(0px)', duration: 1, ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Cleanup
    return () => heroTitle.revert();
  }, { scope: containerRef });

  // 5. 3D Hover Tilt Logic for Bento
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
    
    gsap.to(card, {
      rotateX, rotateY, duration: 0.5, ease: "power2.out", transformPerspective: 1000
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "power2.out" });
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-cream font-sans text-forest overflow-hidden selection:bg-gold/30">
      {/* Texture Overlays */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-50 opacity-40 mix-blend-overlay"></div>
      <div className="fixed inset-0 bg-topo pointer-events-none z-0 opacity-10"></div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 px-8 py-5 mix-blend-difference text-mist">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Leaf size={24} className="text-gold" />
            <span className="font-serif font-bold text-2xl tracking-tight">Agri Live</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium">
            <button onClick={() => navigate('/login')} className="hover:text-gold transition-colors">Log in</button>
            <button onClick={() => navigate('/register')} className="px-6 py-2.5 bg-mist text-forest rounded-full hover:bg-gold transition-colors font-bold">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* 1. Immersive Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 flex flex-col lg:flex-row items-center max-w-7xl mx-auto px-8 min-h-[95vh] z-10">
        
        {/* Animated Background Blobs */}
        <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none z-0 overflow-visible flex items-center justify-center">
          <div className="blob-1 absolute w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-sage/20 rounded-full blur-[100px] -left-1/4 mix-blend-multiply"></div>
          <div className="blob-2 absolute w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-gold/15 rounded-full blur-[90px] right-0 mix-blend-multiply"></div>
        </motion.div>

        {/* Left: Editorial Copy */}
        <div className="relative z-10 w-full lg:w-5/12 pr-0 lg:pr-12 mb-16 lg:mb-0">
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-forest/15 bg-white/40 backdrop-blur-md mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-forest">Agri Live v2.0 Platform</span>
          </div>
          
          <h1 className="hero-title text-6xl md:text-[5.5rem] leading-[1.05] font-serif font-bold tracking-tight text-forest mb-8" style={{ perspective: "1000px" }}>
            Intelligence for Every Acre.
          </h1>
          
          <p className="hero-desc text-lg md:text-xl text-charcoal/70 leading-relaxed font-light mb-10 max-w-lg">
            A premium agricultural intelligence platform merging real-time GIS data, market networks, and AI prediction into a single elegant experience.
          </p>
          
          <div className="hero-cta flex flex-wrap gap-4">
            <button onClick={() => navigate('/register')} className="px-8 py-4 bg-forest text-mist font-bold rounded-full shadow-warm-md hover:bg-[#111A11] hover:shadow-warm-xl transition-all flex items-center gap-2 group">
              Explore Platform <TrendingUp size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right: Floating Dashboard Mockup */}
        <motion.div style={{ y: yDashboard }} className="relative z-10 w-full lg:w-7/12 dashboard-mockup">
          <div className="relative w-full aspect-[4/3] md:aspect-video lg:aspect-square xl:aspect-[4/3] rounded-[28px] border border-white/40 bg-white/60 backdrop-blur-2xl shadow-warm-xl overflow-hidden flex flex-col p-4">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 px-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-sage"></div>
              </div>
              <div className="h-6 w-32 bg-forest/5 rounded-full"></div>
            </div>
            
            {/* Main Content Area */}
            <div className="flex-1 flex gap-4">
              {/* Sidebar */}
              <div className="w-1/3 flex flex-col gap-4">
                <div className="h-24 rounded-2xl bg-gradient-to-br from-sage/10 to-gold/10 border border-white/50 p-4">
                  <div className="h-3 w-16 bg-forest/20 rounded-full mb-3"></div>
                  <div className="h-6 w-24 bg-forest/40 rounded-full"></div>
                </div>
                <div className="flex-1 rounded-2xl bg-white/50 border border-white/50 p-4 flex flex-col gap-3">
                  <div className="h-8 rounded-lg bg-forest/5"></div>
                  <div className="h-8 rounded-lg bg-forest/5"></div>
                  <div className="h-8 rounded-lg bg-forest/5"></div>
                </div>
              </div>
              {/* Map/Chart Area */}
              <div className="flex-1 rounded-2xl bg-[#E8F0E8] border border-forest/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-topo opacity-30"></div>
                {/* Parallax Floating Elements inside mockup */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 w-24 h-24 bg-emerald-500/20 border border-emerald-500/30 rounded-xl rotate-12 backdrop-blur-sm"></motion.div>
                <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }} className="absolute bottom-1/4 right-1/4 w-32 h-20 bg-gold/20 border border-gold/30 rounded-xl -rotate-6 backdrop-blur-sm"></motion.div>
                
                {/* Floating Glass Panel */}
                <div className="absolute top-4 right-4 w-40 bg-white/80 backdrop-blur-md rounded-xl p-3 shadow-warm-sm border border-white">
                  <div className="h-2 w-12 bg-forest/20 rounded-full mb-2"></div>
                  <div className="h-1.5 w-full bg-forest/10 rounded-full mb-1"></div>
                  <div className="h-1.5 w-3/4 bg-forest/10 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Story / Journey Section (Replacing generic how-it-works) */}
      <section className="story-section relative py-32 max-w-5xl mx-auto px-8 z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-forest mb-4">The Agricultural Journey</h2>
          <p className="text-lg text-charcoal/60 max-w-2xl mx-auto">See how data flows from your soil to the global market.</p>
        </div>

        <div className="relative">
          {/* SVG Journey Path */}
          <svg className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 h-full w-24 -z-10 hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 1000">
            <path className="journey-path" d="M 50 0 C 80 200, 20 400, 50 600 C 80 800, 20 900, 50 1000" fill="none" stroke="url(#gradient)" strokeWidth="3" strokeDasharray="10 10" strokeLinecap="round" />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4A7C59" />
                <stop offset="100%" stopColor="#C8A84B" />
              </linearGradient>
            </defs>
          </svg>

          <div className="space-y-32">
            {[
              { title: "Monitor", desc: "High-resolution satellite imagery layers over your parcels. View NDVI health, topography, and real-time hyper-local weather systems.", icon: <Globe size={28}/> },
              { title: "Predict", desc: "Our Gemini AI engine crunches millions of data points to forecast yield and recommend the most profitable crop rotations for your specific soil.", icon: <BrainCircuit size={28}/> },
              { title: "Connect", desc: "Your verified yield data matches directly with verified buyers in the network. Secure purchase requests before you even harvest.", icon: <Network size={28}/> },
              { title: "Prosper", desc: "Maximize revenue, reduce waste, and build long-term sustainability using data-driven agricultural intelligence.", icon: <Activity size={28}/> }
            ].map((node, i) => (
              <div key={i} className={`story-node flex flex-col md:flex-row items-center gap-8 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="w-48 h-48 rounded-full bg-mist border border-forest/10 shadow-warm-lg flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-sage/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="text-forest group-hover:scale-110 transition-transform duration-500">{node.icon}</div>
                  </div>
                </div>
                <div className={`w-full md:w-1/2 text-center ${i % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="text-3xl font-serif font-bold text-forest mb-4">{node.title}</h3>
                  <p className="text-lg text-charcoal/70 leading-relaxed">{node.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Premium Bento Grid */}
      <section className="py-32 px-8 relative z-10 bg-mist border-t border-forest/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-forest mb-4">Unmatched Intelligence</h2>
            <p className="text-lg text-charcoal/60">Features designed not just to work, but to feel extraordinary.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">
            {/* GIS Bento */}
            <div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="md:col-span-2 rounded-[28px] bg-white border border-forest/5 p-10 relative overflow-hidden group shadow-warm-sm hover:shadow-warm-xl transition-all duration-500">
              {/* Dynamic Glow */}
              <div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(600px circle at var(--x, 0px) var(--y, 0px), rgba(74, 124, 89, 0.1), transparent 40%)' }} />
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-forest border border-forest/5">
                  <MapIcon size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-serif font-bold text-forest mb-3">Precision GIS Mapping</h3>
                  <p className="text-charcoal/60 max-w-md text-lg">Full-bleed interactive maps. Draw boundaries, analyze NDVI, and view satellite data with 100% clarity.</p>
                </div>
              </div>
              
              {/* Background abstract visual */}
              <div className="absolute right-0 bottom-0 w-2/3 h-2/3 bg-topo opacity-20 pointer-events-none rounded-tl-full bg-forest/5 mix-blend-multiply transition-transform duration-700 group-hover:scale-105"></div>
            </div>

            {/* AI Bento */}
            <div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="md:row-span-2 rounded-[28px] bg-forest text-mist p-10 relative overflow-hidden group shadow-warm-md hover:shadow-warm-xl transition-all duration-500">
              <div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(600px circle at var(--x, 0px) var(--y, 0px), rgba(200, 168, 75, 0.15), transparent 40%)' }} />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-gold mb-8">
                  <BrainCircuit size={32} />
                </div>
                <h3 className="text-3xl font-serif font-bold text-mist mb-4">AI Prediction Engine</h3>
                <p className="text-mist/70 text-lg flex-1">Advanced machine learning that doesn't just show data, it tells you what to do next. Maximize yield. Minimize risk.</p>
                
                <div className="mt-8 bg-white/5 rounded-2xl p-5 border border-white/10 backdrop-blur-md">
                   <div className="flex justify-between items-center mb-2">
                     <span className="text-xs uppercase tracking-widest text-gold font-bold">Forecast</span>
                     <LineChart size={16} className="text-sage" />
                   </div>
                   <div className="text-xl font-bold mb-4">+24% Expected Yield</div>
                   <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                     <motion.div initial={{ width: 0 }} whileInView={{ width: '76%' }} transition={{ duration: 1.5, delay: 0.5 }} className="h-full bg-gradient-to-r from-sage to-gold rounded-full"></motion.div>
                   </div>
                </div>
              </div>
            </div>

            {/* Trust Bento */}
            <div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="rounded-[28px] bg-white border border-forest/5 p-8 relative overflow-hidden group shadow-warm-sm hover:shadow-warm-md transition-all duration-500">
               <div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(400px circle at var(--x, 0px) var(--y, 0px), rgba(74, 124, 89, 0.08), transparent 40%)' }} />
               <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-forest border border-forest/5 mb-6"><ShieldCheck size={24}/></div>
               <h3 className="text-2xl font-serif font-bold text-forest mb-2">Verified Trust</h3>
               <p className="text-charcoal/60">Every participant is vetted. Secure, transparent agricultural trading.</p>
            </div>
            
            {/* Market Bento */}
            <div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="rounded-[28px] bg-white border border-forest/5 p-8 relative overflow-hidden group shadow-warm-sm hover:shadow-warm-md transition-all duration-500">
               <div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(400px circle at var(--x, 0px) var(--y, 0px), rgba(200, 168, 75, 0.08), transparent 40%)' }} />
               <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-forest border border-forest/5 mb-6"><TrendingUp size={24}/></div>
               <h3 className="text-2xl font-serif font-bold text-forest mb-2">Live Markets</h3>
               <p className="text-charcoal/60">Real-time commodity pricing and direct buyer matching.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest py-20 px-8 text-mist/60 border-t border-mist/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-6 md:mb-0 text-mist">
             <Leaf size={24} className="text-gold" />
             <span className="font-serif font-bold text-xl">Agri Live v2.0</span>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} Premium Intelligence Platform.
          </div>
        </div>
      </footer>
    </div>
  );
}
