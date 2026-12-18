import React from 'react';
import { useApp } from '../context/AppContext';
import {
  PawPrint,
  Plus,
  ShieldCheck,
  ShieldAlert,
  QrCode,
  Calendar,
  Syringe,
  Pill,
  Sparkles,
  ArrowRight,
  Activity,
  Bot,
  Truck,
  Heart,
  Clock,
  AlertTriangle,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

export const OwnerDashboard: React.FC = () => {
  const {
    currentUser,
    pets,
    selectedPetId,
    setSelectedPetId,
    selectedPet,
    vaccinations,
    vetRecords,
    medications,
    setActiveView,
    setActiveQrPet,
    setEmergencyModalOpen,
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const currentPet = selectedPet || pets[0];

  const petVacs = vaccinations.filter((v) => v.pet_id === currentPet?.id);
  const rabiesRecord = petVacs.find((v) => v.vaccine_name.toLowerCase().includes('rabies'));
  const nextVac = petVacs
    .filter((v) => v.status === 'due_soon' || v.status === 'overdue')
    .sort((a, b) => new Date(a.next_due_date).getTime() - new Date(b.next_due_date).getTime())[0];

  const petCheckups = vetRecords.filter((r) => r.pet_id === currentPet?.id);
  const latestCheckup = petCheckups[0];

  const petMeds = medications.filter((m) => m.pet_id === currentPet?.id && m.active);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Greeting Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-1 max-w-xl">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-emerald-100 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
            <span>Petverse Preventive Care Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {getGreeting()}, {currentUser?.name || 'Pet Parent'} 👋
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            All your pet healthcare passports, verified rabies certifications, and transit bookings are up to date.
          </p>
        </div>

        {/* Quick Actions in Header */}
        <div className="relative z-10 flex flex-wrap gap-2.5 sm:self-center">
          <button
            onClick={() => currentPet && setActiveQrPet(currentPet)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-white text-slate-900 hover:bg-emerald-50 text-xs font-bold shadow-md transition-all"
          >
            <QrCode className="w-4 h-4 text-emerald-600" />
            <span>{currentPet?.name || 'Pet'}'s QR Identity</span>
          </button>
          <button
            onClick={() => setEmergencyModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md transition-all animate-pulse"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emergency / Bite Mode</span>
          </button>
        </div>

        {/* Decorative background circle */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Pet Selector Cards Strip */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <PawPrint className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">My Registered Pets</h2>
          </div>
          <button
            onClick={() => setActiveView('add-pet')}
            className="flex items-center space-x-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Register Another Pet</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(pets || []).map((pet) => {
            const isSelected = pet.id === selectedPetId;
            const pRabies = vaccinations.find(
              (v) => v.pet_id === pet.id && v.vaccine_name.toLowerCase().includes('rabies')
            );
            const isOverdue = pRabies?.status === 'overdue';

            return (
              <div
                key={pet.id}
                onClick={() => setSelectedPetId(pet.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center space-x-3.5 relative overflow-hidden ${
                  isSelected
                    ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/10'
                    : 'bg-white/80 border-slate-200 hover:border-slate-300'
                }`}
              >
                <img
                  src={pet.photo_url}
                  alt={pet.name}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 truncate">{pet.name}</h3>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        isOverdue
                          ? 'bg-rose-100 text-rose-800'
                          : pRabies?.status === 'due_soon'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      Rabies: {pRabies ? pRabies.status.replace('_', ' ') : 'Registered'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {pet.breed} • {pet.age_display}
                  </p>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="font-mono font-semibold text-emerald-700">{pet.petverse_id}</span>
                    <span className="text-slate-600">Care Score: <strong>{pet.care_score}/100</strong></span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add New Pet Quick Card */}
          <button
            onClick={() => setActiveView('add-pet')}
            className="p-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500 hover:bg-emerald-50/40 text-slate-500 hover:text-emerald-800 transition-all flex flex-col items-center justify-center text-center space-y-1 min-h-[96px]"
          >
            <Plus className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-bold text-slate-800">Add New Pet</span>
            <span className="text-[11px] text-slate-600">Generate ID & QR Tag</span>
          </button>
        </div>
      </div>

      {/* Selected Pet Health Intelligence Bento Grid */}
      {currentPet && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Pet Status Card (col-span-8) */}
          <div className="lg:col-span-8 space-y-5">
            {/* Health Passport Overview Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={currentPet.photo_url}
                    alt={currentPet.name}
                    className="w-12 h-12 rounded-xl object-cover border-2 border-emerald-500"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-bold text-slate-900">{currentPet.name}'s Health Passport</h3>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Verified
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{currentPet.petverse_id}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveView('health-passport')}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold transition-colors"
                  >
                    View Full Passport
                  </button>
                  <button
                    onClick={() => setActiveQrPet(currentPet)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-1 shadow-xs transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Collar QR</span>
                  </button>
                </div>
              </div>

              {/* Status Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* Rabies Status */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block">Rabies Status</span>
                  <span className="text-sm font-extrabold text-emerald-950 mt-1 block">
                    {rabiesRecord?.status === 'current' ? 'Current ✓' : 'Attention'}
                  </span>
                  <span className="text-[11px] text-emerald-700 block mt-0.5 truncate">
                    {rabiesRecord?.verification_status === 'vet_verified' ? 'Vet Certified' : 'Owner added'}
                  </span>
                </div>

                {/* Next Vaccine */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Upcoming Vaccine</span>
                  <span className="text-sm font-bold text-slate-900 mt-1 block truncate">
                    {nextVac ? nextVac.vaccine_name : 'All up to date'}
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    {nextVac ? `Due ${nextVac.next_due_date}` : 'Annual schedule'}
                  </span>
                </div>

                {/* Last Checkup */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Recent Checkup</span>
                  <span className="text-sm font-bold text-slate-900 mt-1 block truncate">
                    {latestCheckup ? latestCheckup.clinic_name : 'No visits recorded'}
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    {latestCheckup ? `${latestCheckup.date} (${latestCheckup.weight_kg} kg)` : 'Schedule visit'}
                  </span>
                </div>

                {/* Active Prescriptions */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Daily Meds</span>
                  <span className="text-sm font-bold text-slate-900 mt-1 block">
                    {petMeds.length} Active Rx
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5 truncate">
                    {petMeds[0] ? `${petMeds[0].reminder_time} daily` : 'None required'}
                  </span>
                </div>
              </div>

              {/* Vaccination Timeline Preview */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1.5">
                    <Syringe className="w-4 h-4 text-cyan-600" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Immunization Ledger ({petVacs.length} Recorded)
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveView('vaccinations')}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center"
                  >
                    <span>Manage Vaccines</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2">
                  {petVacs.slice(0, 3).map((vac) => (
                    <div
                      key={vac.id}
                      className="p-3 rounded-xl bg-slate-50/60 border border-slate-200/80 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            vac.status === 'current'
                              ? 'bg-emerald-500'
                              : vac.status === 'due_soon'
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                        />
                        <div>
                          <span className="font-bold text-slate-900">{vac.vaccine_name}</span>
                          <span className="text-slate-500 text-[11px] block">
                            Administered {vac.administered_date} • {vac.clinic_name}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span
                          className={`font-semibold text-[11px] px-2 py-0.5 rounded-full ${
                            vac.verification_status === 'vet_verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {vac.verification_status === 'vet_verified' ? '✓ Certified' : 'Pending Vet'}
                        </span>
                        <span className="text-slate-500 text-[10px] block mt-0.5">
                          Next: {vac.next_due_date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Medication Reminders */}
              {petMeds.length > 0 && (
                <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs">
                      <Pill className="w-4 h-4 text-amber-600" />
                      <span>Active Medication Schedule</span>
                    </div>
                    <button
                      onClick={() => setActiveView('medications')}
                      className="text-[11px] text-amber-800 font-semibold hover:underline"
                    >
                      Edit Schedule
                    </button>
                  </div>
                  {petMeds.map((med) => (
                    <div
                      key={med.id}
                      className="bg-white p-2.5 rounded-xl border border-amber-200/60 flex items-center justify-between text-xs"
                    >
                      <div>
                        <strong className="text-slate-900">{med.medication_name}</strong>
                        <p className="text-slate-500 text-[11px]">
                          {med.dosage} • {med.frequency}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-800">{med.reminder_time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Access Services Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                onClick={() => setActiveView('pet-taxi')}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 transition-all cursor-pointer group shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-2.5">
                  <Truck className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">Book Pet Taxi</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Vet visits & transit shuttles</p>
              </div>

              <div
                onClick={() => setActiveView('grooming')}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 transition-all cursor-pointer group shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-2.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">Grooming & Spa</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Certified hygienic salons</p>
              </div>

              <div
                onClick={() => setActiveView('shop')}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 transition-all cursor-pointer group shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2.5">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">Petverse Store</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Food, supplements & tags</p>
              </div>
            </div>
          </div>

          {/* Right Column: AI Assistant & Risk Screening (col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Pet Care Score Card */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Preventive Care Score
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Tier: Optimal
                </span>
              </div>

              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-black text-slate-900">{currentPet.care_score}</span>
                <span className="text-slate-400 font-semibold text-sm">/ 100</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full"
                  style={{ width: `${currentPet.care_score}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed">
                Calculated from verified core vaccinations, adherence to checkup intervals, and recorded microchip details.
              </p>
            </div>

            {/* Gemini AI Assistant Card */}
            <div className="bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950 rounded-3xl p-5 text-white shadow-lg space-y-4">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Petverse AI Advisor</h4>
                  <p className="text-[11px] text-purple-200">Powered by Gemini 3.8 Flash</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Ask questions regarding nutrition, wellness schedules, or prepare questions for your next vet appointment.
              </p>

              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => setActiveView('ai-assistant')}
                  className="w-full text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 transition-colors truncate"
                >
                  💬 "What vaccines does {currentPet.name} need next?"
                </button>
                <button
                  onClick={() => setActiveView('ai-assistant')}
                  className="w-full text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 transition-colors truncate"
                >
                  💬 "How do I care for {currentPet.name}'s breed?"
                </button>
              </div>

              <button
                onClick={() => setActiveView('ai-assistant')}
                className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center space-x-1.5"
              >
                <span>Open AI Assistant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Health Risk Screening Card */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-800">
                  <Activity className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  AI Symptom & Risk Screening
                </h4>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Check symptoms against clinical benchmarks to determine if urgent veterinary intervention is advised.
              </p>

              <button
                onClick={() => setActiveView('risk-screening')}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
              >
                <span>Run Symptom Risk Check</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
