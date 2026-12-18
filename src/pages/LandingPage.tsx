import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  QrCode,
  Syringe,
  ShieldAlert,
  Bot,
  Stethoscope,
  Truck,
  ShoppingBag,
  Search,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Lock,
  HeartHandshake,
  Activity,
  FileCheck,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveView, setSelectedPetId, setActiveQrPet, pets } = useApp();
  const [activeHeroPet, setActiveHeroPet] = useState<'max' | 'luna'>('max');

  const maxPet = pets[0];
  const lunaPet = pets[1] || pets[0];

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white pt-12 pb-20 sm:pt-16 sm:pb-28">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span>Next-Gen Digital Pet Healthcare & Safety</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
                Every Pet.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                  One Identity.
                </span>{' '}
                Better Care.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Manage your pet’s identity, vaccinations, veterinary records, safety, services and everyday care — all
                in one unified, vet-verified platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="w-full sm:w-auto px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center space-x-2 group"
                >
                  <span>Launch Petverse App</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setActiveView('demo-mode')}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 rounded-2xl font-semibold text-sm border border-slate-200 shadow-xs transition-colors flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Interactive Judging Tour</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-slate-200/60 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <div className="text-xl font-extrabold text-slate-900">100%</div>
                  <div className="text-xs text-slate-500 font-medium">Vet Verification Flow</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">Instant</div>
                  <div className="text-xs text-slate-500 font-medium">Bite & QR Emergency</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">Gemini AI</div>
                  <div className="text-xs text-slate-500 font-medium">Preventive Triage</div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Digital Pet Passport Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm rounded-3xl bg-white p-5 shadow-2xl border border-slate-200/80">
                {/* Pet switcher toggle */}
                <div className="flex bg-slate-100 p-1 rounded-xl mb-4 text-xs font-bold">
                  <button
                    onClick={() => setActiveHeroPet('max')}
                    className={`flex-1 py-1.5 rounded-lg transition-all ${
                      activeHeroPet === 'max' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Max (Golden Retriever)
                  </button>
                  <button
                    onClick={() => setActiveHeroPet('luna')}
                    className={`flex-1 py-1.5 rounded-lg transition-all ${
                      activeHeroPet === 'luna' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Luna (Persian Cat)
                  </button>
                </div>

                {/* Digital Pet Card */}
                {activeHeroPet === 'max' ? (
                  <div className="space-y-4">
                    <div className="relative h-44 rounded-2xl overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop&q=80"
                        alt="Max"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                      <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        ACTIVE PASSPORT
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <h3 className="text-xl font-bold">Max</h3>
                        <p className="text-xs font-mono text-emerald-300 font-semibold">PV-DOG-8F42A1</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700">Rabies Immunization</span>
                        <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                          ✓ Vet Verified (Current)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700">Core DHPP Booster</span>
                        <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                          ✓ Certified
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700">Next Due Date</span>
                        <span className="text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded text-[11px]">
                          ⚠ 12 Oct (Bordetella)
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
                      <div className="text-xs">
                        <span className="text-emerald-900 font-bold block">Pet Care Score</span>
                        <span className="text-slate-500 text-[11px]">Preventive completeness</span>
                      </div>
                      <span className="text-xl font-extrabold text-emerald-700">92 / 100</span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedPetId(maxPet.id);
                        setActiveQrPet(maxPet);
                      }}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors"
                    >
                      <QrCode className="w-4 h-4 text-emerald-400" />
                      <span>View Secure QR Tag</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative h-44 rounded-2xl overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80"
                        alt="Luna"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                      <div className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3" />
                        ATTENTION NEEDED
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <h3 className="text-xl font-bold">Luna</h3>
                        <p className="text-xs font-mono text-emerald-300 font-semibold">PV-CAT-82B31D9A</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700">FVRCP Booster</span>
                        <span className="text-rose-700 font-bold bg-rose-100 px-2 py-0.5 rounded text-[11px]">
                          Overdue (Booster Due)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700">Rabies 1-Year</span>
                        <span className="text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded text-[11px]">
                          Pending Vet Verification
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700">Microchip ID</span>
                        <span className="text-slate-800 font-mono text-[11px]">985141005520194</span>
                      </div>
                    </div>

                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
                      <div className="text-xs">
                        <span className="text-amber-900 font-bold block">Pet Care Score</span>
                        <span className="text-slate-500 text-[11px]">Overdue vaccines reduce score</span>
                      </div>
                      <span className="text-xl font-extrabold text-amber-700">78 / 100</span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedPetId(lunaPet.id);
                        setActiveQrPet(lunaPet);
                      }}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors"
                    >
                      <QrCode className="w-4 h-4 text-amber-400" />
                      <span>View Secure QR Tag</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Why Petverse? */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block mb-1">
              Core Innovation
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950">
              Why Pet Healthcare Needs a Unified Digital Identity
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Fragmented paper vaccine booklets, unverified claims during emergency bite incidents, and missed booster
              schedules put pets, owners, and healthcare workers at risk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <QrCode className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Permanent Digital Identity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every pet receives a unique Petverse ID (e.g. PV-DOG-8F42A1) linked to a scannable collar QR code and
                encrypted health ledger.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Vet-Verified Vaccinations</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Owners record dates and licensed veterinarians audit and seal records with a certified digital timestamp
                to eliminate fraudulent paperwork.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Rapid Emergency Triage</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                During animal bite or scratch incidents, emergency personnel scan the QR code to instantly review safe,
                epidemiological rabies status and notify owners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: The Petverse 12-Pillar Ecosystem Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block mb-1">
              Complete Platform
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950">A Connected Pet-Care Ecosystem</h2>
            <p className="text-sm text-slate-600 mt-2">
              From routine wellness and veterinary verification to taxi transport and emergency protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: QrCode,
                title: 'Digital Pet Identity',
                desc: 'Universal ID code, scannable QR collar medallion, and privacy-shielded public scan page.',
                color: 'text-emerald-600 bg-emerald-50',
                view: 'pet-identity',
              },
              {
                icon: FileCheck,
                title: 'Digital Health Passport',
                desc: 'Complete medical timeline covering immunizations, checkups, surgeries, and weight vitals.',
                color: 'text-teal-600 bg-teal-50',
                view: 'health-passport',
              },
              {
                icon: Syringe,
                title: 'Vaccination Tracker',
                desc: 'Continuous booster countdowns, batch logging, and one-click veterinary verification.',
                color: 'text-cyan-600 bg-cyan-50',
                view: 'vaccinations',
              },
              {
                icon: ShieldAlert,
                title: 'Emergency / Bite Mode',
                desc: 'Time-critical incident logging, wound care instructions, and safety protocol guidance.',
                color: 'text-rose-600 bg-rose-50',
                view: 'emergency-mode',
              },
              {
                icon: Bot,
                title: 'Petverse AI Assistant',
                desc: 'Gemini 3.8 Flash powered educational preventive guidance and checkup preparation.',
                color: 'text-purple-600 bg-purple-50',
                view: 'ai-assistant',
              },
              {
                icon: Activity,
                title: 'Health Risk Screening',
                desc: 'Transparent LOW/MEDIUM/HIGH risk scoring with contributing factor analysis.',
                color: 'text-amber-600 bg-amber-50',
                view: 'risk-screening',
              },
              {
                icon: Stethoscope,
                title: 'Veterinary Network',
                desc: 'Verified clinical portal for veterinarians to review records, log checkups, and certify vaccines.',
                color: 'text-blue-600 bg-blue-50',
                view: 'vet-dashboard',
              },
              {
                icon: Truck,
                title: 'Pet Taxi Transit',
                desc: 'Crate-secured, climate-controlled ride booking with door-to-door vet shuttle services.',
                color: 'text-indigo-600 bg-indigo-50',
                view: 'pet-taxi',
              },
              {
                icon: ShoppingBag,
                title: 'Pet Marketplace',
                desc: 'Personalized product category recommendations based on pet breed, age, and allergies.',
                color: 'text-orange-600 bg-orange-50',
                view: 'shop',
              },
              {
                icon: Search,
                title: 'Lost Pet Recovery',
                desc: 'Emergency community broadcasts with real-time neighbor sighting coordinates.',
                color: 'text-red-600 bg-red-50',
                view: 'lost-pets',
              },
              {
                icon: Lock,
                title: 'Safety & Privacy Shield',
                desc: 'Strict zero-leak architecture: private owner addresses and medical notes are never shown.',
                color: 'text-slate-600 bg-slate-100',
                view: 'settings',
              },
              {
                icon: HeartHandshake,
                title: 'Pet Care Score',
                desc: '0 to 100 preventive adherence score motivating routine veterinary wellness compliance.',
                color: 'text-emerald-700 bg-emerald-100/60',
                view: 'dashboard',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveView(feature.view as any)}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-10 h-10 rounded-xl ${feature.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{feature.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                    <span>Explore Module</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Medical Safety Disclaimer Callout */}
      <section className="py-8 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
          <div className="inline-flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" />
            <span>Health & Safety Compliance Commitment</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto leading-relaxed">
            “Petverse helps pet owners keep vaccinations and health records up to date and provides verified health
            information during emergencies. Animal bites and scratches can require urgent medical assessment. Seek
            medical care promptly and follow advice from qualified healthcare professionals.”
          </p>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="py-20 bg-emerald-600 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Empower Your Pet’s Care Journey Today.
          </h2>
          <p className="text-base text-emerald-100 max-w-2xl mx-auto">
            Get an official Petverse ID, generate your emergency QR collar tag, and synchronize verified veterinary
            vaccination records in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveView('dashboard')}
              className="px-8 py-3.5 bg-white text-emerald-900 hover:bg-emerald-50 rounded-2xl font-bold text-sm shadow-xl transition-all"
            >
              Get Started Free
            </button>
            <button
              onClick={() => setActiveView('demo-mode')}
              className="px-6 py-3.5 bg-emerald-700/60 hover:bg-emerald-700 text-white rounded-2xl font-semibold text-sm border border-emerald-400/30 transition-colors"
            >
              Take Judging Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
