/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { ToastContainer } from './components/layout/ToastContainer';
import { QRCodeModal } from './components/modals/QRCodeModal';
import { EmergencyModal } from './components/modals/EmergencyModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { OwnerDashboard } from './pages/OwnerDashboard';
import { DigitalPetIdentityPage } from './pages/DigitalPetIdentityPage';
import { HealthPassportPage } from './pages/HealthPassportPage';
import { VaccinationTrackerPage } from './pages/VaccinationTrackerPage';
import { CheckupTrackerPage } from './pages/CheckupTrackerPage';
import { MedicationTrackerPage } from './pages/MedicationTrackerPage';
import { EmergencyIncidentPage } from './pages/EmergencyIncidentPage';
import { LostPetPage } from './pages/LostPetPage';
import { ServicesPage } from './pages/ServicesPage';
import { PetShopPage } from './pages/PetShopPage';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { RiskScreeningPage } from './pages/RiskScreeningPage';
import { VeterinarianDashboard } from './pages/VeterinarianDashboard';
import { ServiceProviderDashboard } from './pages/ServiceProviderDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AddPetPage } from './pages/AddPetPage';
import { PublicEmergencyProfile } from './pages/PublicEmergencyProfile';

const AppContent: React.FC = () => {
  const { activeView, setActiveView, setPublicPetverseTarget } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Close mobile sidebar on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeView]);

  // Handle URL path on first load (e.g. /pet/PV-2025-0814)
  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/pet/')) {
      const petId = path.replace('/pet/', '').trim();
      if (petId) {
        setPublicPetverseTarget(petId);
        setActiveView('public-emergency-view');
      }
    }
  }, [setActiveView, setPublicPetverseTarget]);

  // If viewing the public emergency view, render with clean standalone navigation
  if (activeView === 'public-emergency-view') {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
        <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-mono font-bold text-emerald-400">PUBLIC EMERGENCY DISCOVERY</span>
          </div>
          <button
            onClick={() => setActiveView('landing')}
            className="text-xs text-slate-400 hover:text-white underline font-medium"
          >
            ← Back to Petverse Home
          </button>
        </div>
        <main className="flex-1">
          <PublicEmergencyProfile />
        </main>
        <ToastContainer />
      </div>
    );
  }

  // If landing page
  if (activeView === 'landing') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)} />
        <main className="flex-1">
          <LandingPage />
        </main>
        <EmergencyModal />
        <ToastContainer />
      </div>
    );
  }

  // Standard authenticated / app view
  const renderMainView = () => {
    switch (activeView) {
      case 'dashboard':
      case 'my-pets':
        return <OwnerDashboard />;
      case 'pet-identity':
        return <DigitalPetIdentityPage />;
      case 'health-passport':
        return <HealthPassportPage />;
      case 'vaccinations':
        return <VaccinationTrackerPage />;
      case 'checkups':
        return <CheckupTrackerPage />;
      case 'medications':
        return <MedicationTrackerPage />;
      case 'incidents':
      case 'emergency-mode':
        return <EmergencyIncidentPage />;
      case 'lost-pets':
        return <LostPetPage />;
      case 'services':
        return <ServicesPage initialType="all" />;
      case 'pet-taxi':
        return <ServicesPage initialType="taxi" />;
      case 'grooming':
        return <ServicesPage initialType="grooming" />;
      case 'boarding':
        return <ServicesPage initialType="boarding" />;
      case 'shop':
        return <PetShopPage />;
      case 'ai-assistant':
        return <AiAssistantPage />;
      case 'risk-screening':
        return <RiskScreeningPage />;
      case 'vet-dashboard':
      case 'vet-verification':
        return <VeterinarianDashboard />;
      case 'provider-dashboard':
        return <ServiceProviderDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'add-pet':
        return <AddPetPage />;
      default:
        return <OwnerDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased text-slate-900 selection:bg-emerald-500 selection:text-white">
      <Navbar onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar mobileOpen={mobileMenuOpen} onCloseMobile={() => setMobileMenuOpen(false)} />

        <main className="flex-1 overflow-y-auto pb-20 md:pb-8">
          {renderMainView()}
        </main>
      </div>

      <BottomNav />
      <QRCodeModal />
      <EmergencyModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
