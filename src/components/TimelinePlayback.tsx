import React, { useState, useEffect } from 'react';
import { useGISStore } from '../lib/useGISStore';
import { Play, Pause, FastForward, Rewind } from 'lucide-react';
import { Button } from './ui/Button';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CURRENT_YEAR = new Date().getFullYear();
const TIMELINE = Array.from({ length: 12 }, (_, i) => `${MONTHS[i]} ${CURRENT_YEAR}`);

export function TimelinePlayback() {
  const { timelineDate, setTimelineDate } = useGISStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(TIMELINE.length - 1);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= TIMELINE.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    setTimelineDate(TIMELINE[currentIndex]);
  }, [currentIndex, setTimelineDate]);

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[900] w-full max-w-2xl px-4">
      <div className="bg-white/90 backdrop-blur-xl border border-forest/20 rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              className="w-8 h-8 rounded-full"
            >
              <Rewind size={14} />
            </Button>
            <Button
              variant="primary"
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full shadow-lg"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-1" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentIndex(Math.min(TIMELINE.length - 1, currentIndex + 1))}
              className="w-8 h-8 rounded-full"
            >
              <FastForward size={14} />
            </Button>
          </div>

          <div className="flex-1 px-4">
            <div className="relative h-2 bg-gray-200 rounded-full cursor-pointer group">
              <div 
                className="absolute top-0 left-0 h-full bg-forest rounded-full transition-all duration-300 ease-out"
                style={{ width: `${(currentIndex / (TIMELINE.length - 1)) * 100}%` }}
              />
              <input
                type="range"
                min={0}
                max={TIMELINE.length - 1}
                value={currentIndex}
                onChange={(e) => {
                  setCurrentIndex(parseInt(e.target.value));
                  setIsPlaying(false);
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-forest rounded-full shadow-md transition-all duration-300 ease-out pointer-events-none"
                style={{ left: `calc(${(currentIndex / (TIMELINE.length - 1)) * 100}% - 8px)` }}
              />
            </div>
            <div className="flex justify-between mt-2">
              {TIMELINE.map((date, idx) => (
                <div 
                  key={date} 
                  className={`text-[10px] font-bold transition-colors ${
                    idx === currentIndex ? 'text-forest scale-110' : 'text-gray-400'
                  }`}
                  style={{ transformOrigin: 'center' }}
                >
                  {date.split(' ')[0]}
                </div>
              ))}
            </div>
          </div>

          <div className="text-sm font-bold text-forest w-20 text-right">
            {TIMELINE[currentIndex]}
          </div>
        </div>
      </div>
    </div>
  );
}
