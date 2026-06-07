import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';
import { Leaf, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../lib/mockData';

const VISUALIZER_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2000&auto=format&fit=crop",
    title: "Global Intelligence",
    desc: "Connect your local parcel to a global network of buyers."
  },
  {
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=2000&auto=format&fit=crop",
    title: "Precision GIS",
    desc: "Analyze NDVI, soil moisture, and topography with centimeter accuracy."
  },
  {
    image: "https://images.unsplash.com/photo-1592982537447-6f23f8cb206e?q=80&w=2000&auto=format&fit=crop",
    title: "AI Prediction",
    desc: "Maximize yields using our proprietary market forecasting models."
  }
];

export function Auth({ type = 'login' }: { type?: 'login' | 'register' }) {
  const [role, setRole] = useState<UserRole>('farmer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  
  const navigate = useNavigate();
  const { setUserRole, setUserName } = useAppStore();

  // Dynamic visualizer carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % VISUALIZER_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network delay for premium feel
    setTimeout(() => {
      setUserRole(role);
      setUserName(email.split('@')[0] || 'User');
      navigate(`/${role}/dashboard`);
    }, 800);
  };

  return (
    <div className="min-h-screen flex bg-mist font-sans text-charcoal">
      
      {/* LEFT: Dynamic Visualizer */}
      <div className="hidden lg:flex w-[45%] relative flex-col justify-end overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={VISUALIZER_SLIDES[slideIdx].image} 
              alt="Agriculture" 
              className="w-full h-full object-cover"
            />
            {/* Topographic Overlay */}
            <div className="absolute inset-0 bg-topo opacity-20 mix-blend-overlay"></div>
            {/* Dark Gradient for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent"></div>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 p-12 text-mist max-w-lg mb-12">
          <div className="flex items-center gap-2 mb-8">
             <Leaf size={28} className="text-gold" />
             <span className="font-serif font-bold text-2xl">Agri Live</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="font-serif font-bold text-4xl mb-4 leading-tight">{VISUALIZER_SLIDES[slideIdx].title}</h2>
              <p className="text-lg text-mist/80">{VISUALIZER_SLIDES[slideIdx].desc}</p>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex gap-2 mt-8">
            {VISUALIZER_SLIDES.map((_, idx) => (
              <div key={idx} className="h-1 w-8 bg-white/20 rounded-full overflow-hidden">
                {idx === slideIdx && (
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: "100%" }} 
                    transition={{ duration: 10, ease: "linear" }}
                    className="h-full bg-gold rounded-full"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: Premium Auth Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-8 sm:px-16 md:px-24 bg-cream relative">
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none mix-blend-overlay"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md relative z-10"
        >
          <div className="mb-10 lg:hidden flex items-center gap-2">
            <Leaf size={28} className="text-gold" />
            <h1 className="font-serif font-bold text-2xl text-forest">Agri Live</h1>
          </div>

          <h2 className="text-4xl font-serif font-bold text-forest mb-3 tracking-tight">
            {type === 'login' ? 'Welcome back.' : 'Join the network.'}
          </h2>
          <p className="text-charcoal/60 mb-10 text-lg">
            {type === 'login' ? 'Sign in to access your intelligence dashboard.' : 'Create an account to start your journey.'}
          </p>

          {/* Gliding Role Selector */}
          <div className="relative flex bg-white p-1.5 rounded-[20px] mb-8 shadow-warm-sm border border-forest/5">
            {(['farmer', 'buyer', 'admin'] as UserRole[]).map(r => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 py-3 rounded-[16px] text-sm font-bold capitalize relative z-10 transition-colors duration-300 ${role === r ? 'text-forest' : 'text-charcoal/50 hover:text-charcoal'}`}
              >
                {role === r && (
                  <motion.div
                    layoutId="role-pill"
                    className="absolute inset-0 bg-mist border border-forest/5 rounded-[16px] shadow-[0_2px_10px_rgba(26,46,26,0.04)] z-[-1]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Premium Input: Email */}
            <div className="relative group">
              <label 
                className={`absolute left-4 transition-all duration-200 pointer-events-none z-10
                  ${focusedInput === 'email' || email ? 'top-2 text-[10px] text-forest/60 font-bold uppercase tracking-wider' : 'top-4 text-sm text-charcoal/50'}
                `}
              >
                Email Address
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                className="w-full px-4 pt-6 pb-2 bg-white border border-forest/10 rounded-[16px] focus:outline-none shadow-sm text-forest font-medium transition-all duration-300 relative z-0"
              />
              {/* Focus Glow border */}
              <div className={`absolute inset-0 rounded-[16px] border-2 pointer-events-none transition-colors duration-300 ${focusedInput === 'email' ? 'border-gold/50 shadow-[0_0_15px_rgba(200,168,75,0.2)]' : 'border-transparent'}`}></div>
            </div>

            {/* Premium Input: Password */}
            <div className="relative group">
              <label 
                className={`absolute left-4 transition-all duration-200 pointer-events-none z-10
                  ${focusedInput === 'password' || password ? 'top-2 text-[10px] text-forest/60 font-bold uppercase tracking-wider' : 'top-4 text-sm text-charcoal/50'}
                `}
              >
                Password
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                className="w-full px-4 pt-6 pb-2 bg-white border border-forest/10 rounded-[16px] focus:outline-none shadow-sm text-forest font-medium transition-all duration-300 relative z-0"
              />
               {/* Focus Glow border */}
               <div className={`absolute inset-0 rounded-[16px] border-2 pointer-events-none transition-colors duration-300 ${focusedInput === 'password' ? 'border-gold/50 shadow-[0_0_15px_rgba(200,168,75,0.2)]' : 'border-transparent'}`}></div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-forest hover:bg-[#111A11] text-mist font-bold rounded-[18px] shadow-warm-md transition-colors mt-6 flex justify-center items-center gap-2"
            >
              {isSubmitting ? (
                 <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-5 h-5 border-2 border-mist/30 border-t-mist rounded-full"></motion.div>
              ) : (
                 type === 'login' ? 'Sign In' : 'Create Account'
              )}
            </motion.button>
          </form>

          <div className="mt-10 text-center text-sm text-charcoal/60">
            {type === 'login' ? (
              <p>Don't have an account? <span onClick={() => navigate('/register')} className="text-forest font-bold cursor-pointer hover:text-gold transition-colors">Sign up</span></p>
            ) : (
              <p>Already have an account? <span onClick={() => navigate('/login')} className="text-forest font-bold cursor-pointer hover:text-gold transition-colors">Sign in</span></p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
