import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, MessageSquare, Cpu, BookOpen, Calendar, Building2,
  FileText, Award, Star, Image, Users, BarChart3, Settings, LogOut,
  Menu, ChevronLeft, Moon, Sun, FileSpreadsheet, MessageCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

const navItems = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'Inquiries', path: '/admin/inquiries', icon: MessageSquare },
  { label: 'Quotations', path: '/admin/quotations', icon: FileSpreadsheet },
  { label: 'Feedbacks', path: '/admin/feedbacks', icon: MessageCircle },
  { label: 'Solutions', path: '/admin/solutions', icon: Cpu },
  { label: 'Articles', path: '/admin/articles', icon: FileText },
  { label: 'Case Studies', path: '/admin/case-studies', icon: BookOpen },
  { label: 'Testimonials', path: '/admin/testimonials', icon: Star },
  { label: 'Gallery', path: '/admin/gallery', icon: Image },
  { label: 'Users', path: '/admin/users', icon: Users, adminOnly: true },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();

  const handleLogout = () => { logout(); navigate('/login'); };
  const filteredNav = navItems.filter(item => !item.adminOnly || user?.role === 'admin');

  const Sidebar = () => (
    <aside className={`admin-sidebar ${collapsed ? 'admin-sidebar-collapsed' : ''} flex flex-col h-full`}>
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2.5 px-5'} h-16 border-b border-gray-100 dark:border-gray-800`}>
        <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0"><span className="text-white font-bold text-xs tracking-tight">AI</span></div>
        {!collapsed && <span className="text-base font-bold text-gray-900 dark:text-white whitespace-nowrap">AI Admin</span>}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {filteredNav.map(item => {
          const active = item.path === '/admin' ? location.pathname === '/admin' || location.pathname === '/admin/' : location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${collapsed ? 'justify-center' : ''} ${active ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'}`}>
              <item.icon size={20} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-100 dark:border-gray-800">
        <button onClick={handleLogout} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors cursor-pointer ${collapsed ? 'justify-center' : ''}`}>
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <div className="hidden lg:block"><Sidebar /></div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed inset-y-0 left-0 z-50 lg:hidden"><Sidebar /></motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"><Menu size={20} /></button>
            <button onClick={() => setCollapsed(!collapsed)} className="hidden lg:flex p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"><ChevronLeft size={20} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} /></button>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 font-bold text-sm">{user?.fullName?.charAt(0) || 'A'}</div>
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{user?.fullName || 'Admin'}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role || 'admin'}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
