import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, Trash2, AlertTriangle, Lightbulb, Handshake, Info, ShieldAlert } from 'lucide-react';
import { useNotificationStore, NotificationType } from '../lib/notificationStore';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

function NotificationIcon({ type }: { type: NotificationType }) {
  switch (type) {
    case 'match': return <Handshake size={16} className="text-gold" />;
    case 'insight': return <Lightbulb size={16} className="text-sage" />;
    case 'alert': return <AlertTriangle size={16} className="text-[#EF4444]" />;
    case 'admin': return <ShieldAlert size={16} className="text-charcoal" />;
    default: return <Info size={16} className="text-[#3B82F6]" />;
  }
}

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotificationStore();
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-forest hover:bg-forest/5 rounded-full transition-colors"
        title="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#EF4444] rounded-full border-2 border-mist"></span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-80 bg-mist border border-forest/10 shadow-[0_10px_30px_rgba(26,46,26,0.1)] rounded-xl z-50 overflow-hidden flex flex-col max-h-[400px]"
          >
            <div className="p-4 border-b border-forest/5 flex items-center justify-between bg-cream shrink-0">
              <h3 className="font-serif font-bold text-forest">Notifications</h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead} 
                  className="text-xs font-bold text-sage hover:text-forest transition-colors"
                >
                  Mark all read
                </button>
              )}
            </div>
            
            <div className="overflow-y-auto flex-1 p-2 space-y-1 thin-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-charcoal/50 text-sm">
                  No notifications yet.
                </div>
              ) : (
                notifications.map(n => (
                  <div 
                    key={n.id}
                    onClick={() => {
                      markAsRead(n.id);
                      if (n.actionUrl) {
                        navigate(n.actionUrl);
                        setIsOpen(false);
                      }
                    }}
                    className={`p-3 rounded-lg flex items-start gap-3 transition-colors ${
                      n.read ? 'hover:bg-forest/5 opacity-70' : 'bg-white shadow-[0_2px_10px_rgba(26,46,26,0.03)] border-l-2 border-gold hover:bg-cream cursor-pointer'
                    } ${n.actionUrl ? 'cursor-pointer' : ''}`}
                  >
                    <div className="mt-0.5 bg-forest/5 p-1.5 rounded-md shrink-0">
                      <NotificationIcon type={n.type} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-forest leading-tight mb-1 truncate">{n.title}</h4>
                      <p className="text-xs text-charcoal/80 leading-relaxed max-w-full break-words">{n.message}</p>
                      <span className="text-[10px] uppercase text-charcoal/40 font-mono block mt-2">
                        {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    {!n.read && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); markAsRead(n.id); }}
                        className="text-charcoal/30 hover:text-sage p-1 rounded-full shrink-0"
                        title="Mark as read"
                      >
                        <Check size={14} />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>

            {notifications.length > 0 && (
               <div className="p-2 border-t border-forest/5 bg-cream text-center shrink-0">
                 <button 
                  onClick={clearAll}
                  className="text-xs font-bold text-charcoal/50 hover:text-[#EF4444] transition-colors flex items-center justify-center gap-1 w-full p-2 rounded-lg hover:bg-forest/5"
                 >
                   <Trash2 size={12} /> Clear All
                 </button>
               </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
