import React, { useEffect, useState } from 'react';
import { useNotificationStore, Notification } from '../lib/notificationStore';
import { AnimatePresence, motion } from 'motion/react';
import { X, Handshake, Lightbulb, AlertTriangle, ShieldAlert, Info } from 'lucide-react';

export function ToastArea() {
  const notifications = useNotificationStore(state => state.notifications);
  const [toasts, setToasts] = useState<Notification[]>([]);

  useEffect(() => {
    // Whenever notifications change, check if there's a new unread one
    const newest = notifications[0];
    if (newest && !newest.read && new Date(newest.createdAt).getTime() > Date.now() - 2000) {
      setToasts(prev => {
        if (prev.find(t => t.id === newest.id)) return prev;
        
        // Remove toast automatically after 5 seconds
        setTimeout(() => {
          setToasts(current => current.filter(t => t.id !== newest.id));
        }, 5000);
        
        return [newest, ...prev].slice(0, 3); // Max 3 toasts at a time
      });
    }
  }, [notifications]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={`toast-${toast.id}`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className="w-80 bg-forest text-mist p-4 rounded-xl shadow-[0_10px_30px_rgba(26,46,26,0.3)] pointer-events-auto border border-sage/30 relative flex gap-3 items-start"
          >
            <div className={`mt-0.5 p-1.5 rounded bg-mist/10 ${
              toast.type === 'match' ? 'text-gold' : 
              toast.type === 'insight' ? 'text-sage' : 
              toast.type === 'alert' ? 'text-[#EF4444]' : 'text-mist'
            }`}>
              {toast.type === 'match' && <Handshake size={18} />}
              {toast.type === 'insight' && <Lightbulb size={18} />}
              {toast.type === 'alert' && <AlertTriangle size={18} />}
              {toast.type === 'admin' && <ShieldAlert size={18} />}
              {toast.type !== 'match' && toast.type !== 'insight' && toast.type !== 'alert' && toast.type !== 'admin' && <Info size={18} />}
            </div>

            <div className="flex-1 pr-4">
              <h4 className="font-bold text-sm text-gold mb-1">{toast.title}</h4>
              <p className="text-xs text-mist/90 leading-relaxed">{toast.message}</p>
            </div>

            <button 
              onClick={() => setToasts(t => t.filter(item => item.id !== toast.id))}
              className="absolute top-2 right-2 text-mist/50 hover:text-mist p-1"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
