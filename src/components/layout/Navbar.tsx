import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  ShieldAlert,
  Search,
  Bell,
  ShoppingCart,
  QrCode,
  Sparkles,
  UserCheck,
  Stethoscope,
  Truck,
  Shield,
  Menu,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC<{ onToggleMobileMenu?: () => void }> = ({ onToggleMobileMenu = () => {} }) => {
  const {
    currentUser,
    switchRole,
    allUsers,
    switchAccountUser,
    activeView,
    setActiveView,
    notifications = [],
    markNotificationAsRead,
    cart = [],
    setEmergencyModalOpen,
    searchQuery,
    setSearchQuery,
    selectedPet,
    setActiveQrPet,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const unreadCount = (notifications || []).filter((n) => !n.read).length;
  const cartCount = (cart || []).reduce((acc, c) => acc + c.quantity, 0);

  const roles: { role: UserRole; label: string; icon: any; color: string }[] = [
    { role: 'pet_owner', label: 'Pet Owner', icon: UserCheck, color: 'text-emerald-700' },
    { role: 'veterinarian', label: 'Veterinarian', icon: Stethoscope, color: 'text-cyan-700' },
    { role: 'service_provider', label: 'Service Provider', icon: Truck, color: 'text-amber-700' },
    { role: 'admin', label: 'Platform Admin', icon: Shield, color: 'text-purple-700' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      {/* Top Demo & Safety Bar */}
      <div className="bg-slate-900 text-slate-200 text-[11px] px-4 py-1.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">PETVERSE ECOSYSTEM</span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-300">“Every Pet. One Identity. Better Care.”</span>
        </div>

        {/* Authenticated Account Switcher */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          <span className="hidden md:inline text-slate-400">Signed In:</span>
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium transition-colors"
            >
              <span className="capitalize">{currentUser?.name || 'Account'} ({currentUser?.role ? currentUser.role.replace('_', ' ') : 'Guest'})</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-2xl border border-slate-200 py-1 z-50 text-slate-800">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  Switch Authenticated Account
                </div>
                {(allUsers && allUsers.length > 0 ? allUsers : currentUser ? [currentUser] : []).map((user) => {
                  const isCurrent = currentUser?.id === user?.id;
                  return (
                    <button
                      key={user.id}
                      onClick={() => {
                        switchAccountUser(user.id);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center space-x-2 px-3 py-2 text-xs text-left transition-colors ${
                        isCurrent ? 'bg-slate-100 font-bold text-slate-900' : 'hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <img
                        src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                        alt={user.name}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-semibold text-slate-900">{user.name}</div>
                        <div className="text-[10px] text-slate-400 uppercase">{user.role?.replace('_', ' ')}</div>
                      </div>
                      {isCurrent && <span className="text-[10px] text-emerald-600 font-bold">Active</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Mobile menu toggle + Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActiveView('dashboard')}
            className="flex items-center space-x-2 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-extrabold text-lg shadow-sm shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              PV
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-slate-950 block leading-tight">
                PET<span className="text-emerald-600">VERSE</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-500 block leading-none">
                Pet Identity & Care
              </span>
            </div>
          </button>
        </div>

        {/* Center: Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Petverse ID, pet name, clinic, or service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-100/80 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Right: Actions (Emergency Mode, QR, Cart, Notifications, User) */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Quick Pet QR ID Shortcut */}
          {selectedPet && (
            <button
              onClick={() => setActiveQrPet(selectedPet)}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold transition-colors"
              title="Show Petverse QR Tag"
            >
              <QrCode className="w-4 h-4 text-emerald-600" />
              <span>{selectedPet.name}'s ID</span>
            </button>
          )}

          {/* URGENT EMERGENCY BUTTON */}
          <button
            onClick={() => setEmergencyModalOpen(true)}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/30 transition-all active:scale-95 animate-pulse"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="hidden xs:inline uppercase tracking-wide">Emergency</span>
          </button>

          {/* Cart button */}
          <button
            onClick={() => setActiveView('shop')}
            className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Petverse Shop Basket"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-in fade-in duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Notifications & Alerts ({unreadCount} unread)
                  </h4>
                  <span className="text-[11px] text-emerald-600 font-semibold cursor-pointer">
                    Live Feed
                  </span>
                </div>

                <div className="mt-3 max-h-72 overflow-y-auto space-y-2">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">No notifications yet.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationAsRead(n.id);
                          if (n.link) setActiveView(n.link.replace('/', '') as any);
                          setNotifOpen(false);
                        }}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                          n.read
                            ? 'bg-slate-50/60 border-slate-100 text-slate-600'
                            : 'bg-emerald-50/40 border-emerald-200/60 text-slate-900 font-medium'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <h5 className="text-xs font-bold text-slate-900">{n.title}</h5>
                          {!n.read && <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1" />}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-snug">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User profile avatar */}
          <div
            onClick={() => setActiveView('settings')}
            className="flex items-center space-x-2 pl-2 border-l border-slate-200 cursor-pointer"
          >
            <img
              src={currentUser?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
              alt={currentUser?.name || 'User'}
              className="w-8 h-8 rounded-xl object-cover border border-slate-300"
            />
            <div className="hidden xl:block text-left">
              <span className="text-xs font-bold text-slate-900 block leading-tight truncate max-w-[120px]">
                {currentUser?.name || 'Guest User'}
              </span>
              <span className="text-[10px] font-semibold text-emerald-600 uppercase block leading-none">
                {currentUser?.role ? currentUser.role.replace('_', ' ') : 'Pet Owner'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
