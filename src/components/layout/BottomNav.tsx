import React from 'react';
import { useApp } from '../../context/AppContext';
import { LayoutDashboard, PawPrint, ShieldAlert, FileCheck2, Building2, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeView, setActiveView, setEmergencyModalOpen } = useApp();

  const isHome = activeView === 'dashboard' || activeView === 'landing';
  const isPets = activeView === 'my-pets' || activeView === 'add-pet' || activeView === 'pet-identity';
  const isHealth = activeView === 'health-passport' || activeView === 'vaccinations' || activeView === 'checkups' || activeView === 'medications';
  const isServices = activeView === 'services' || activeView === 'pet-taxi' || activeView === 'grooming' || activeView === 'boarding' || activeView === 'shop';
  const isProfile = activeView === 'settings' || activeView === 'vet-dashboard' || activeView === 'provider-dashboard' || activeView === 'admin-dashboard';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        <button
          onClick={() => setActiveView('dashboard')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
            isHome ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setActiveView('my-pets')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
            isPets ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <PawPrint className="w-5 h-5 mb-0.5" />
          <span>Pets</span>
        </button>

        {/* Central Floating Emergency Button */}
        <button
          onClick={() => setEmergencyModalOpen(true)}
          className="flex flex-col items-center -mt-5 bg-gradient-to-tr from-rose-600 to-red-500 text-white p-2.5 rounded-full shadow-lg shadow-rose-500/40 border-2 border-white transition-transform active:scale-90 animate-pulse"
          aria-label="Emergency Bite & Incident Mode"
        >
          <ShieldAlert className="w-6 h-6" />
        </button>

        <button
          onClick={() => setActiveView('health-passport')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
            isHealth ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <FileCheck2 className="w-5 h-5 mb-0.5" />
          <span>Health</span>
        </button>

        <button
          onClick={() => setActiveView('services')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
            isServices ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <Building2 className="w-5 h-5 mb-0.5" />
          <span>Services</span>
        </button>

        <button
          onClick={() => setActiveView('settings')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
            isProfile ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span>Profile</span>
        </button>
      </div>
    </nav>
  );
};
