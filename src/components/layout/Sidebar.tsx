import React from 'react';
import { useApp, AppView } from '../../context/AppContext';
import {
  LayoutDashboard,
  PawPrint,
  PlusCircle,
  QrCode,
  FileCheck2,
  Syringe,
  Stethoscope,
  Pill,
  ShieldAlert,
  AlertOctagon,
  Search,
  Sparkles,
  Bot,
  Activity,
  Truck,
  Scissors,
  Home,
  ShoppingBag,
  CalendarCheck2,
  Building2,
  ShieldCheck,
  Settings,
  Sparkle,
  Compass,
  X,
  RefreshCw,
} from 'lucide-react';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen = false, onCloseMobile = () => {} }) => {
  const {
    activeView,
    setActiveView,
    currentUser,
    pets = [],
    selectedPetId,
    setSelectedPetId,
    selectedPet,
    setActiveQrPet,
    resetDemoDatabase,
    setEmergencyModalOpen,
  } = useApp();

  const navItem = (view: AppView, label: string, icon: any, badge?: string, emergency?: boolean) => {
    const Icon = icon;
    const isActive = activeView === view;

    return (
      <button
        key={view}
        onClick={() => {
          setActiveView(view);
          onCloseMobile?.();
        }}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
          emergency
            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
            : isActive
            ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/80 shadow-xs'
            : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
        }`}
      >
        <div className="flex items-center space-x-2.5 truncate">
          <Icon
            className={`w-4 h-4 shrink-0 transition-colors ${
              emergency
                ? 'text-rose-600'
                : isActive
                ? 'text-emerald-600'
                : 'text-slate-400 group-hover:text-slate-600'
            }`}
          />
          <span className="truncate">{label}</span>
        </div>
        {badge && (
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
              emergency
                ? 'bg-rose-600 text-white'
                : isActive
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 lg:top-16 z-50 lg:z-30 h-screen lg:h-[calc(100vh-4rem)] w-64 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
              PV
            </div>
            <span className="font-extrabold text-slate-900 text-sm">PETVERSE</span>
          </div>
          <button onClick={onCloseMobile} className="p-1 rounded-lg text-slate-500 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pet Quick Switcher Widget */}
        {currentUser?.role === 'pet_owner' && (pets || []).length > 0 && (
          <div className="p-3 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 px-1">
              <span>Selected Pet</span>
              <button
                onClick={() => {
                  setActiveView('add-pet');
                  onCloseMobile?.();
                }}
                className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-0.5"
              >
                <PlusCircle className="w-3 h-3" /> Add
              </button>
            </div>
            <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-slate-200">
              <img
                src={selectedPet?.photo_url}
                alt={selectedPet?.name}
                className="w-8 h-8 rounded-lg object-cover border border-emerald-500"
              />
              <div className="flex-1 min-w-0">
                <select
                  value={selectedPetId}
                  onChange={(e) => setSelectedPetId(e.target.value)}
                  aria-label="Active Pet Selector"
                  className="w-full text-xs font-bold text-slate-900 bg-transparent border-none focus:outline-none cursor-pointer"
                >
                  {(pets || []).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.species})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] font-mono text-emerald-700 truncate">{selectedPet?.petverse_id}</p>
              </div>
              <button
                onClick={() => selectedPet && setActiveQrPet(selectedPet)}
                className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"
                title="Show QR Code"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          {/* Main Navigation */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Main</div>
            {navItem('dashboard', 'Dashboard', LayoutDashboard)}
            {navItem('landing', 'Landing Showcase', Compass)}
          </div>

          {/* Core Pet Identity & Health Passport */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Pet Identity & Care</div>
            {navItem('add-pet', 'Register New Pet', PlusCircle)}
            {navItem('pet-identity', 'Digital Pet Identity', QrCode)}
            {navItem('health-passport', 'Health Passport', FileCheck2)}
            {navItem('vaccinations', 'Vaccination Tracker', Syringe)}
            {navItem('checkups', 'Veterinary Checkups', Stethoscope)}
            {navItem('medications', 'Medication Schedule', Pill)}
          </div>

          {/* Safety & Emergency Workflows */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Emergency & Safety</div>
            <button
              onClick={() => {
                setEmergencyModalOpen(true);
                onCloseMobile?.();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors"
            >
              <div className="flex items-center space-x-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>🚨 Emergency / Bite Desk</span>
              </div>
              <span className="text-[10px] font-extrabold bg-rose-600 text-white px-1.5 py-0.2 rounded-full">
                Priority
              </span>
            </button>
            {navItem('incidents', 'Incident Reports', AlertOctagon)}
            {navItem('lost-pets', 'Lost Pet Recovery', Search)}
          </div>

          {/* Pet Services Ecosystem */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Services & Shop</div>
            {navItem('services', 'All Services & Bookings', Building2)}
            {navItem('pet-taxi', 'Pet Taxi Transit', Truck)}
            {navItem('grooming', 'Grooming & Spa', Scissors)}
            {navItem('boarding', 'Boarding & Resorts', Home)}
            {navItem('shop', 'Petverse Shop', ShoppingBag)}
          </div>

          {/* AI Intelligence */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">AI Intelligence</div>
            {navItem('ai-assistant', 'Petverse AI Assistant', Bot, 'Gemini')}
            {navItem('risk-screening', 'Health Risk Screening', Activity)}
          </div>

          {/* Professional & Admin Portals */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Portals & Admin</div>
            {navItem('vet-dashboard', 'Veterinarian Portal', Stethoscope)}
            {navItem('provider-dashboard', 'Provider Portal', Truck)}
            {navItem('admin-dashboard', 'Admin & Public Safety', ShieldCheck, 'Control')}
          </div>
        </div>

        {/* Sidebar Footer: Reset Demo Database */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/80">
          <button
            onClick={resetDemoDatabase}
            className="w-full flex items-center justify-center space-x-1.5 py-1.5 px-3 bg-white hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-200 text-xs font-semibold transition-colors shadow-2xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </aside>
    </>
  );
};
