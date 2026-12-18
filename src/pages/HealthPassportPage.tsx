import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileCheck2,
  Syringe,
  Stethoscope,
  Pill,
  Heart,
  Plus,
  ShieldCheck,
  AlertTriangle,
  Calendar,
  Activity,
  Printer,
  ChevronRight,
} from 'lucide-react';

export const HealthPassportPage: React.FC = () => {
  const {
    pets,
    selectedPetId,
    setSelectedPetId,
    selectedPet,
    vaccinations,
    vetRecords,
    medications,
    setActiveView,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'vaccines' | 'checkups' | 'meds'>('all');

  const currentPet = selectedPet || pets[0];

  if (!currentPet) {
    return (
      <div className="p-8 text-center text-slate-500">No pet selected. Please add a pet first.</div>
    );
  }

  const petVacs = vaccinations.filter((v) => v.pet_id === currentPet.id);
  const petCheckups = vetRecords.filter((r) => r.pet_id === currentPet.id);
  const petMeds = medications.filter((m) => m.pet_id === currentPet.id);

  const handleExportPassport = () => {
    window.print();
    addToast('info', 'Exporting Passport', 'Print / PDF preview opened for health record.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <img
            src={currentPet.photo_url}
            alt={currentPet.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500 shadow-xs"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{currentPet.name}'s Health Passport</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                Score: {currentPet.care_score}/100
              </span>
            </div>
            <p className="text-xs text-slate-500 font-mono mt-0.5">{currentPet.petverse_id} • {currentPet.breed}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Pet Switcher */}
          <select
            value={selectedPetId}
            onChange={(e) => setSelectedPetId(e.target.value)}
            className="px-3 py-2 text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none"
          >
            {(pets || []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.species})
              </option>
            ))}
          </select>

          <button
            onClick={handleExportPassport}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export / Print</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-2xl text-xs font-bold max-w-md">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTab === 'all' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          All Records
        </button>
        <button
          onClick={() => setActiveTab('vaccines')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTab === 'vaccines' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Vaccines ({petVacs.length})
        </button>
        <button
          onClick={() => setActiveTab('checkups')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTab === 'checkups' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Checkups ({petCheckups.length})
        </button>
        <button
          onClick={() => setActiveTab('meds')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTab === 'meds' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Meds ({petMeds.length})
        </button>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* VACCINATIONS SECTION */}
        {(activeTab === 'all' || activeTab === 'vaccines') && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Syringe className="w-5 h-5 text-cyan-600" />
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  Immunization History & Boosters
                </h3>
              </div>
              <button
                onClick={() => setActiveView('vaccinations')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add / Manage Vaccines</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {petVacs.map((vac) => (
                <div
                  key={vac.id}
                  className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between text-xs space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{vac.vaccine_name}</h4>
                      <p className="text-slate-500 text-[11px]">
                        Administered: <strong>{vac.administered_date}</strong>
                      </p>
                      <p className="text-slate-500 text-[11px]">
                        Clinic: {vac.clinic_name} • Dr: {vac.veterinarian_name}
                      </p>
                    </div>

                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        vac.status === 'current'
                          ? 'bg-emerald-100 text-emerald-800'
                          : vac.status === 'due_soon'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {vac.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">
                      Next Renewal: <strong className="text-slate-800">{vac.next_due_date}</strong>
                    </span>
                    <span
                      className={`font-semibold ${
                        vac.verification_status === 'vet_verified' ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {vac.verification_status === 'vet_verified' ? '✓ Vet Certified' : 'Owner Recorded'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHECKUPS & CLINICAL NOTES SECTION */}
        {(activeTab === 'all' || activeTab === 'checkups') && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Stethoscope className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  Veterinary Checkups & Physical Exams
                </h3>
              </div>
              <button
                onClick={() => setActiveView('checkups')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Checkup</span>
              </button>
            </div>

            {petCheckups.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No checkup records logged yet.</p>
            ) : (
              <div className="space-y-3">
                {petCheckups.map((check) => (
                  <div key={check.id} className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 text-xs space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span className="font-bold text-slate-900 text-sm">{check.date}</span>
                        <span className="text-slate-400">•</span>
                        <span className="font-semibold text-slate-700">{check.clinic_name}</span>
                        <span className="text-slate-500">({check.veterinarian_name})</span>
                      </div>
                      <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                        Weight: {check.weight_kg} kg
                      </span>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-1">
                      <strong className="text-slate-800 block">Clinical Findings:</strong>
                      <p className="text-slate-600 leading-relaxed">{check.findings}</p>
                    </div>

                    {check.treatment && (
                      <div className="text-[11px] text-slate-600">
                        <strong>Treatment / Plan:</strong> {check.treatment}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MEDICATIONS & PRESCRIPTIONS */}
        {(activeTab === 'all' || activeTab === 'meds') && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Pill className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  Prescription Schedules & Dosages
                </h3>
              </div>
              <button
                onClick={() => setActiveView('medications')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Medication</span>
              </button>
            </div>

            {petMeds.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No active prescriptions.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {petMeds.map((med) => (
                  <div
                    key={med.id}
                    className="p-4 rounded-2xl bg-amber-50/40 border border-amber-200/70 flex items-center justify-between text-xs"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900">{med.medication_name}</h4>
                      <p className="text-slate-500 text-[11px]">
                        {med.dosage} • {med.frequency}
                      </p>
                      <p className="text-amber-800 font-semibold text-[11px] mt-1">
                        ⏰ Reminder: {med.reminder_time}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        med.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {med.active ? 'Active' : 'Completed'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
