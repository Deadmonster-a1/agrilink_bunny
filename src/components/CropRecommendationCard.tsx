import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  cropName: string;
  score: number;
  risk: "Low" | "Medium" | "High";
  reasoning: string;
  icon?: React.ReactNode;
}

export function CropRecommendationCard({ cropName, score, risk, reasoning, icon }: Props) {
  const [expanded, setExpanded] = useState(false);

  const riskColors = {
    Low: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    High: "bg-red-100 text-red-800",
  };

  return (
    <div className="bg-mist border border-forest/5 rounded-xl p-4 shadow-[0_4px_20px_rgba(26,46,26,0.05)] hover:shadow-[0_8px_30px_rgba(26,46,26,0.08)] transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest">
            {icon || <Leaf size={20} />}
          </div>
          <div>
            <h4 className="font-serif font-bold text-forest text-lg">{cropName}</h4>
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${riskColors[risk]}`}>
              {risk} Risk
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-mono font-bold text-gold">{score}</div>
          <div className="text-xs text-charcoal/60 uppercase tracking-wider">Score</div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-forest/10 rounded-full h-1.5 mb-4 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-gold h-1.5 rounded-full"
        />
      </div>

      <button 
        onClick={() => setExpanded(!expanded)}
        className="flex items-center text-sm font-medium text-sage hover:text-forest transition-colors gap-1"
      >
        <span>Why recommended?</span>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-3 mt-3 border-t border-forest/10 text-sm text-charcoal/80 leading-relaxed">
              {reasoning}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
