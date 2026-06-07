import React, { useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Leaf, LayoutDashboard, Map, Sprout, Brain, Store, Settings, LogOut, Menu } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { NotificationCenter } from './NotificationCenter';
import { useNotificationStore } from '../lib/notificationStore';
import { ToastArea } from './ToastArea';
import { AIChatWidget } from './AIChatWidget';
import { Button } from './ui/Button';

const farmerLinks = [
  { to: '/farmer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/farmer/parcels', icon: Map, label: 'My Parcels' },
  { to: '/farmer/production', icon: Sprout, label: 'Crop Production' },
  { to: '/farmer/insights', icon: Brain, label: 'AI Insights' },
];

const buyerLinks = [
  { to: '/buyer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/buyer/browse', icon: Store, label: 'Browse Crops' },
  { to: '/buyer/requests', icon: Map, label: 'My Requests' },
];

const adminLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/analytics', icon: Brain, label: 'Analytics' },
  { to: '/admin/map', icon: Map, label: 'GIS Map' },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { userRole, logout } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const { addNotification } = useNotificationStore();

  useEffect(() => {
    // Simulate real-time notifications arriving on an interval
    const timeouts: NodeJS.Timeout[] = [];
    
    timeouts.push(setTimeout(() => {
      addNotification({
        type: 'alert',
        title: 'New Buyer Request',
        message: 'Reliance Fresh just initiated a request for 20 tons of Banganapalli Mangoes.',
        actionUrl: '/buyer/requests'
      });
    }, 10000));

    timeouts.push(setTimeout(() => {
      addNotification({
        type: 'admin',
        title: 'System Update',
        message: 'Platform maintenance scheduled for tomorrow 02:00 AM IST. Expect 15 mins of downtime.',
      });
    }, 35000));

    return () => timeouts.forEach(clearTimeout);
  }, []);

  const links = userRole === 'farmer' ? farmerLinks : 
                userRole === 'buyer' ? buyerLinks : 
                userRole === 'admin' ? adminLinks : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getPageTitle = (pathname: string) => {
    if (pathname.includes('/farmer/dashboard')) return 'Farmer Dashboard';
    if (pathname.includes('/farmer/parcels')) return 'GIS Intelligence Hub';
    if (pathname.includes('/farmer/production')) return 'Crop Production';
    if (pathname.includes('/farmer/insights')) return 'AI Insights';
    if (pathname.includes('/buyer/dashboard')) return 'Buyer Dashboard';
    if (pathname.includes('/buyer/browse')) return 'Marketplace';
    if (pathname.includes('/buyer/requests')) return 'Purchase Requests';
    if (pathname.includes('/admin/dashboard')) return 'Platform Overview';
    if (pathname.includes('/admin/analytics')) return 'System Analytics';
    if (pathname.includes('/admin/map')) return 'National GIS Map';
    return 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="bg-forest text-mist h-screen sticky top-0 flex flex-col z-20 flex-shrink-0 overflow-hidden"
          >
            <div className="p-6 border-b border-sage/30 flex items-center gap-3">
              <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                <Leaf className="text-forest" size={20} />
              </div>
              <span className="font-serif text-mist font-bold tracking-wide text-xl whitespace-nowrap uppercase">Agri Live</span>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
              {links.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 transition-colors whitespace-nowrap",
                      isActive 
                        ? "bg-sage/20 text-gold border-l-4 border-gold rounded-r-lg" 
                        : "text-mist/70 hover:bg-sage/10 rounded-lg"
                    )}
                  >
                    <link.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                    <span className="font-medium text-sm">{link.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="p-6 mt-auto space-y-4">
              <div className="bg-sage/10 rounded-xl p-4 border border-sage/20">
                <p className="text-mist/60 text-xs mb-1 uppercase tracking-widest">District Help</p>
                <p className="text-gold font-medium text-sm">+91 1800-AGRI-LIVE</p>
              </div>
              <Button 
                onClick={handleLogout}
                variant="ghost"
                className="w-full justify-start text-mist/70 hover:text-white hover:bg-sage/10 transition-colors"
                leftIcon={<LogOut size={20} />}
              >
                Logout
              </Button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-x-hidden">
        <header className="h-20 bg-mist border-b border-forest/5 flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 text-forest hover:bg-forest/5 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-serif text-forest capitalize">{getPageTitle(location.pathname)}</h1>
              <p className="text-xs text-sage font-mono tracking-tighter">LOCATION: Guntur, Andhra Pradesh (16.3067° N, 80.4365° E)</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <NotificationCenter />
            <div className="text-right mr-2 hidden md:block">
              <p className="text-sm font-bold text-forest leading-tight">Welcome, {useAppStore().userName || userRole}</p>
              <span className="bg-gold/20 text-forest text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Verified {userRole}</span>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-gold bg-cream flex items-center justify-center font-bold text-forest uppercase">
              {useAppStore().userName?.substring(0, 2) || userRole?.substring(0, 2) || 'U'}
            </div>
          </div>
        </header>

        <div className={`flex flex-col flex-1 w-full overflow-y-auto ${location.pathname.includes('parcels') ? '' : 'p-8 gap-6'}`}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            {children}
          </motion.div>
        </div>
      </main>
      
      <AIChatWidget />
      <ToastArea />
    </div>
  );
}
