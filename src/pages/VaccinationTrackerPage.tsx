import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Syringe,
  Plus,
  ShieldCheck,
  Clock,
  AlertTriangle,
  Building,
  CheckCircle,
  FileCheck,
  Send,
  X,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import {
  calculateVaccineStatus,
  calculatePetCareScore,
  MEDICAL_SAFETY_DISCLAIMERS,
} from '../utils/healthCalculations';

const COMMON_VACCINES = [
  'Rabies (1-Year)',
  'Rabies (3-Year Booster)',
  'DHPP (Distemper, Hepatitis, Parvovirus, Parainfluenza)',
  'Bordetella (Kennel Cough)',
  'Leptospirosis (4-Way)',
  'Lyme Disease',
  'FVRCP (Feline Viral Rhinotracheitis, Calicivirus, Panleukopenia)',
  'FeLV (Feline Leukemia)',
];

export const VaccinationTrackerPage: React.FC = () => {
  const {
    pets,
    selectedPetId,
    setSelectedPetId,
    selectedPet,
    vaccinations,
    addNewVaccination,
    requestVetVerification,
    currentUser,
    addToast,
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'current' | 'due_soon' | 'overdue' | 'pending'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New vac form state
  const [formData, setFormData] = useState({
    pet_id: selectedPetId || pets[0]?.id,
    vaccine_name: COMMON_VACCINES[0],
    administered_date: new Date().toISOString().split('T')[0],
    next_due_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    clinic_name: 'Metro Pet Wellness Hospital',
    veterinarian_name: 'Dr. Elena Rostova, DVM',
    batch_lot_number: `LOT-${Math.floor(100000 + Math.random() * 900000)}`,
    notes: 'Administered sub-Q right hind limb. No adverse reactions observed.',
  });

  const currentPet = selectedPet || pets[0];
  const petVacs = vaccinations.filter((v) => v.pet_id === currentPet?.id);
  const careScore = currentPet ? calculatePetCareScore(currentPet, petVacs) : null;

  const filteredVacs = petVacs.filter((v) => {
    if (filter === 'all') return true;
    if (filter === 'pending') return v.verification_status === 'pending_verification' || v.verification_status === 'correction_requested';
    const computed = calculateVaccineStatus(v.next_due_date);
    return computed.status === filter || v.status === filter;
  });

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addNewVaccination({
        ...formData,
        pet_id: currentPet.id,
      });
      setShowAddModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-cyan-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Syringe className="w-4 h-4" />
            <span>Preventive Immunization Ledger</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Vaccination Tracker & Verification
          </h1>
          <p className="text-xs text-slate-500">
            Official immunization records for {currentPet?.name}. Request certified veterinary verification in one click.
          </p>
        </div>

        <div className="flex items-center space-x-2">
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
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Log Vaccine</span>
          </button>
        </div>
      </div>

      {/* Care Score & Compliance Banner */}
      {careScore && (
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-emerald-950 rounded-3xl p-6 text-white shadow-md border border-cyan-800/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">Health & Care Index</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black">
                {currentPet?.name}&rsquo;s Care Rating: <span className="text-emerald-400">{careScore.score}/100</span> ({careScore.rating})
              </h2>
              <p className="text-xs text-slate-300 max-w-xl">
                Dynamic score based on verified immunizations, rabies law compliance, annual clinical checkups, and registered digital microchip.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 bg-white/10 px-4 py-3 rounded-2xl">
              {careScore.breakdown.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <div className="text-center">
                    <span className="text-lg font-black text-white">{item.points}/{item.maxPoints}</span>
                    <span className="block text-[10px] text-cyan-200 uppercase font-semibold">{item.category}</span>
                  </div>
                  {idx < careScore.breakdown.length - 1 && <div className="w-px h-8 bg-white/20 hidden sm:block" />}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                careScore.score >= 80
                  ? 'bg-emerald-400'
                  : careScore.score >= 60
                  ? 'bg-amber-400'
                  : 'bg-rose-400'
              }`}
              style={{ width: `${careScore.score}%` }}
            />
          </div>
        </div>
      )}

      {/* Mandatory Safety Advisory Notice */}
      <div className="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200/80 flex items-start space-x-2.5 text-xs text-amber-900">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Mandatory Medical Notice:</strong> {MEDICAL_SAFETY_DISCLAIMERS.PUBLIC_DISCLAIMER}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        {(['all', 'current', 'due_soon', 'overdue', 'pending'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-xl capitalize transition-all ${
              filter === tab
                ? 'bg-slate-900 text-white font-bold shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Vaccines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVacs.length === 0 ? (
          <div className="col-span-2 p-12 text-center bg-slate-50 rounded-3xl border border-slate-200">
            <Syringe className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-600">No vaccination records found for this filter.</p>
          </div>
        ) : (
          filteredVacs.map((vac) => {
            const isRabies = vac.vaccine_name.toLowerCase().includes('rabies');
            const isVerified = vac.verification_status === 'vet_verified';
            const isPending = vac.verification_status === 'pending_verification';
            const isCorrection = vac.verification_status === 'correction_requested';
            const isRejected = vac.verification_status === 'rejected';

            const statusCalc = calculateVaccineStatus(vac.next_due_date);

            return (
              <div
                key={vac.id}
                className={`p-5 rounded-3xl bg-white border transition-all space-y-3 shadow-xs ${
                  isRabies ? 'border-emerald-300 ring-1 ring-emerald-500/10' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-slate-900 text-sm">{vac.vaccine_name}</h3>
                      {isRabies && (
                        <span className="bg-emerald-600 text-white text-[9px] font-black uppercase px-1.5 py-0.2 rounded">
                          Core Law
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Administered on <strong>{vac.administered_date}</strong>
                    </p>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${statusCalc.badgeClass}`}
                    >
                      {statusCalc.label}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">
                      {statusCalc.status === 'overdue'
                        ? `${statusCalc.daysRemaining * -1} days overdue`
                        : `${statusCalc.daysRemaining} days valid`}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Administering Clinic:</span>
                    <strong className="text-slate-900">{vac.clinic_name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Attending Veterinarian:</span>
                    <span className="text-slate-800 font-medium">{vac.veterinarian_name}</span>
                  </div>
                  {vac.batch_lot_number && (
                    <div className="flex justify-between font-mono text-[11px]">
                      <span>Batch / Lot No:</span>
                      <span>{vac.batch_lot_number}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-900 pt-1 border-t border-slate-200/60 font-semibold">
                    <span>Next Due Booster:</span>
                    <span className="text-cyan-800">{vac.next_due_date}</span>
                  </div>
                </div>

                {/* Correction Requested or Rejection Notice */}
                {isCorrection && (
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
                    <div className="flex items-center space-x-1.5 font-bold">
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      <span>Veterinarian Requested Information Update:</span>
                    </div>
                    <p className="text-[11px] text-amber-800 italic bg-white/70 p-1.5 rounded">
                      &ldquo;{vac.verification_notes || 'Please verify vaccination lot number and re-submit.'}&rdquo;
                    </p>
                  </div>
                )}

                {isRejected && (
                  <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-900 space-y-1">
                    <div className="flex items-center space-x-1.5 font-bold">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      <span>Verification Declined:</span>
                    </div>
                    <p className="text-[11px] text-rose-800 italic bg-white/70 p-1.5 rounded">
                      &ldquo;{vac.verification_notes || 'Clinical record rejected by attending veterinarian.'}&rdquo;
                    </p>
                  </div>
                )}

                {vac.notes && !isCorrection && !isRejected && (
                  <p className="text-[11px] text-slate-500 italic bg-white px-1">"{vac.notes}"</p>
                )}

                {/* Verification Control */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                  <div className="flex items-center space-x-1.5">
                    {isVerified ? (
                      <div className="space-y-0.5">
                        <span className="inline-flex items-center text-xs font-bold text-emerald-700">
                          <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
                          Verified by Licensed Vet
                        </span>
                        {vac.verified_by_vet && (
                          <span className="block text-[10px] text-slate-500">
                            Signed: {vac.verified_by_vet} on {vac.verified_at?.split('T')[0]}
                          </span>
                        )}
                      </div>
                    ) : isPending ? (
                      <span className="inline-flex items-center text-xs font-semibold text-amber-700">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        Pending Vet Audit
                      </span>
                    ) : isCorrection ? (
                      <span className="inline-flex items-center text-xs font-semibold text-amber-800">
                        <AlertCircle className="w-3.5 h-3.5 mr-1 text-amber-600" />
                        Awaiting Correction
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Owner Recorded</span>
                    )}
                  </div>

                  {!isVerified && !isPending && (
                    <button
                      onClick={() => requestVetVerification(vac.id)}
                      className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center space-x-1 shadow-xs"
                    >
                      <Send className="w-3 h-3" />
                      <span>{isCorrection ? 'Resubmit for Audit' : 'Request Vet Verification'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Vaccine Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Add Immunization Record</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Vaccine Name *</label>
                <select
                  value={formData.vaccine_name}
                  onChange={(e) => setFormData({ ...formData, vaccine_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  {COMMON_VACCINES.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Administered Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.administered_date}
                    onChange={(e) => setFormData({ ...formData, administered_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Next Due Booster *</label>
                  <input
                    type="date"
                    required
                    value={formData.next_due_date}
                    onChange={(e) => setFormData({ ...formData, next_due_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Clinic Name</label>
                  <input
                    type="text"
                    value={formData.clinic_name}
                    onChange={(e) => setFormData({ ...formData, clinic_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Veterinarian Name</label>
                  <input
                    type="text"
                    value={formData.veterinarian_name}
                    onChange={(e) => setFormData({ ...formData, veterinarian_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Batch / Lot Number</label>
                <input
                  type="text"
                  value={formData.batch_lot_number}
                  onChange={(e) => setFormData({ ...formData, batch_lot_number: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold shadow-xs hover:bg-emerald-700"
                >
                  Save Vaccination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
