import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Plus,
  FileCheck,
  UserCheck,
  Building,
  AlertTriangle,
  X,
  Send,
  ExternalLink,
} from 'lucide-react';

export const VeterinarianDashboard: React.FC = () => {
  const {
    currentUser,
    vaccinations,
    vetVerifyVaccination,
    pets,
    vetRecords,
    addNewCheckup,
    incidents,
    setPublicPetverseTarget,
    setActiveView,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'pending' | 'verified' | 'incidents' | 'log_checkup'>('pending');
  const [selectedPetForCheckup, setSelectedPetForCheckup] = useState(pets[0]?.id || '');
  const [actionModal, setActionModal] = useState<{
    open: boolean;
    vaccinationId: string;
    petName: string;
    vaccineName: string;
    mode: 'verify' | 'request_correction' | 'reject';
    notes: string;
  } | null>(null);

  const [checkupForm, setCheckupForm] = useState({
    date: new Date().toISOString().split('T')[0],
    weight_kg: 28.5,
    findings: 'Physical exam clear. Cardiac auscultation normal, no murmurs. Otic canals clean.',
    treatment: 'Core boosters administered. Prescribed routine flea/tick prevention.',
    follow_up_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const pendingVacs = vaccinations.filter((v) => v.verification_status === 'pending_verification');
  const verifiedVacs = vaccinations.filter((v) => v.verification_status === 'vet_verified');

  const openActionDialog = (vacId: string, petName: string, vaccineName: string, mode: 'verify' | 'request_correction' | 'reject') => {
    let defaultNotes = '';
    if (mode === 'verify') defaultNotes = 'Certified by attending veterinary officer with clinical batch validation.';
    if (mode === 'request_correction') defaultNotes = 'Please re-upload a clear photograph of the official clinic vaccination certificate showing the batch lot number.';
    if (mode === 'reject') defaultNotes = 'Vaccination batch or administration dates could not be verified with the issuing medical authority.';

    setActionModal({
      open: true,
      vaccinationId: vacId,
      petName,
      vaccineName,
      mode,
      notes: defaultNotes,
    });
  };

  const executeAction = async () => {
    if (!actionModal) return;
    try {
      await vetVerifyVaccination(actionModal.vaccinationId, actionModal.mode, actionModal.notes);
      setActionModal(null);
    } catch (err: any) {
      addToast('error', 'Action Failed', err.message);
    }
  };

  const handleCheckupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addNewCheckup({
      ...checkupForm,
      pet_id: selectedPetForCheckup,
      clinic_name: 'Metro Pet Wellness Hospital',
      veterinarian_name: currentUser?.name || 'Dr. Elena Rostova, DVM',
    });
    addToast('success', 'Checkup Certified', 'Clinical examination record stamped to permanent pet ledger.');
    setActiveTab('pending');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Vet Portal Hero Header */}
      <div className="bg-gradient-to-r from-cyan-900 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-300">
              <Stethoscope className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-cyan-500/30 text-cyan-200 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  LICENSED CLINICAL PORTAL
                </span>
                <span className="text-xs text-emerald-400 font-semibold">✓ Verified DVM</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                {currentUser?.name || 'Dr. Elena Rostova, DVM'}
              </h1>
              <p className="text-xs text-cyan-200/80">Metro Pet Wellness Hospital • License #VET-94821-CA</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="bg-white/10 px-4 py-2 rounded-2xl text-center">
              <span className="text-xl font-black text-white block">{pendingVacs.length}</span>
              <span className="text-[10px] text-cyan-200 uppercase font-semibold">Pending Audit</span>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-2xl text-center">
              <span className="text-xl font-black text-emerald-400 block">{verifiedVacs.length}</span>
              <span className="text-[10px] text-cyan-200 uppercase font-semibold">Certified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-2xl text-xs font-bold max-w-2xl">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl transition-all ${
            activeTab === 'pending' ? 'bg-white text-cyan-900 shadow-xs' : 'text-slate-500'
          }`}
        >
          Verification Queue ({pendingVacs.length})
        </button>
        <button
          onClick={() => setActiveTab('verified')}
          className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl transition-all ${
            activeTab === 'verified' ? 'bg-white text-cyan-900 shadow-xs' : 'text-slate-500'
          }`}
        >
          Certified Records ({verifiedVacs.length})
        </button>
        <button
          onClick={() => setActiveTab('incidents')}
          className={`flex-1 min-w-[130px] py-2 px-3 rounded-xl transition-all ${
            activeTab === 'incidents' ? 'bg-white text-rose-900 shadow-xs' : 'text-slate-500'
          }`}
        >
          Bite & Health Desk ({incidents.length})
        </button>
        <button
          onClick={() => setActiveTab('log_checkup')}
          className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl transition-all ${
            activeTab === 'log_checkup' ? 'bg-white text-cyan-900 shadow-xs' : 'text-slate-500'
          }`}
        >
          + Log Clinical Exam
        </button>
      </div>

      {/* Action Dialog Modal */}
      {actionModal?.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                {actionModal.mode === 'verify' ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                ) : actionModal.mode === 'request_correction' ? (
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                )}
                <h3 className="text-base font-extrabold text-slate-900">
                  {actionModal.mode === 'verify'
                    ? 'Verify & Certify Immunization'
                    : actionModal.mode === 'request_correction'
                    ? 'Request Record Correction from Owner'
                    : 'Reject Immunization Entry'}
                </h3>
              </div>
              <button
                onClick={() => setActionModal(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Patient:</span>
                <span className="font-bold text-slate-900">{actionModal.petName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Vaccine:</span>
                <span className="font-bold text-slate-900">{actionModal.vaccineName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Attending Vet:</span>
                <span className="font-semibold text-emerald-700">{currentUser?.name || 'Attending DVM'}</span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="block font-bold text-slate-700">
                {actionModal.mode === 'verify'
                  ? 'Clinical Certification Statement / Batch Seal Notes:'
                  : actionModal.mode === 'request_correction'
                  ? 'Reason / Instructions for Pet Owner to Correct:'
                  : 'Justification for Rejection:'}
              </label>
              <textarea
                rows={3}
                required
                value={actionModal.notes}
                onChange={(e) => setActionModal({ ...actionModal, notes: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActionModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeAction}
                className={`px-5 py-2 rounded-xl text-xs font-bold text-white shadow-xs flex items-center space-x-1.5 ${
                  actionModal.mode === 'verify'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : actionModal.mode === 'request_correction'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {actionModal.mode === 'verify'
                    ? 'Stamp Digital DVM Seal'
                    : actionModal.mode === 'request_correction'
                    ? 'Send Correction Request'
                    : 'Confirm Rejection'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: PENDING VERIFICATION QUEUE */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Vaccination Verification Inquiries
            </h2>
            <span className="text-xs text-slate-500">
              Review batch numbers and stamp digital veterinary authorization
            </span>
          </div>

          {pendingVacs.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-800">All verification queues are clear!</p>
              <p className="text-xs text-slate-500 mt-1">
                New requests submitted by owners will populate here for one-click audit.
              </p>
            </div>
          ) : (
            pendingVacs.map((vac) => {
              const pet = pets.find((p) => p.id === vac.pet_id);
              const isRabies = vac.vaccine_name.toLowerCase().includes('rabies');

              return (
                <div
                  key={vac.id}
                  className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                    <div className="flex items-center space-x-3">
                      {pet && (
                        <img
                          src={pet.photo_url}
                          alt={pet.name}
                          className="w-12 h-12 rounded-xl object-cover border-2 border-emerald-500"
                        />
                      )}
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-extrabold text-slate-900 text-sm">
                            {pet?.name} ({pet?.species.toUpperCase()})
                          </h3>
                          <span className="font-mono text-xs text-emerald-700 font-bold">{pet?.petverse_id}</span>
                          {isRabies && (
                            <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              Rabies Core
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          Owner: <strong>{pet?.owner_name}</strong> • Phone: {pet?.emergency_contact_phone}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 self-start sm:self-auto">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      Awaiting DVM Signature
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl text-xs text-slate-600">
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Vaccine / Formulation</span>
                      <strong className="text-slate-900 text-sm">{vac.vaccine_name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Administered / Next Due</span>
                      <span className="text-slate-900 font-semibold">
                        {vac.administered_date} → {vac.next_due_date}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Manufacturer Batch / Lot</span>
                      <span className="font-mono text-slate-900 font-bold">{vac.batch_lot_number || 'N/A'}</span>
                    </div>
                  </div>

                  {vac.notes && (
                    <p className="text-xs text-slate-500 italic bg-white px-1">Notes: "{vac.notes}"</p>
                  )}

                  <div className="pt-2 flex flex-wrap justify-end gap-2 border-t border-slate-100">
                    <button
                      onClick={() => openActionDialog(vac.id, pet?.name || 'Pet', vac.vaccine_name, 'reject')}
                      className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-semibold transition-colors"
                    >
                      Reject Record
                    </button>
                    <button
                      onClick={() => openActionDialog(vac.id, pet?.name || 'Pet', vac.vaccine_name, 'request_correction')}
                      className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-xl text-xs font-semibold transition-colors flex items-center space-x-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Request Correction</span>
                    </button>
                    <button
                      onClick={() => openActionDialog(vac.id, pet?.name || 'Pet', vac.vaccine_name, 'verify')}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify & Stamp Digital Seal</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: CERTIFIED RECORDS */}
      {activeTab === 'verified' && (
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
            Certified Immunization Registry ({verifiedVacs.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {verifiedVacs.map((vac) => {
              const pet = pets.find((p) => p.id === vac.pet_id);
              return (
                <div key={vac.id} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2 text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{vac.vaccine_name}</h4>
                      <p className="text-slate-500">
                        Pet: <strong className="text-slate-800">{pet?.name}</strong> ({pet?.petverse_id})
                      </p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Certified DVM
                    </span>
                  </div>
                  <div className="text-slate-600 pt-1 border-t border-slate-100 space-y-1">
                    <div>Administered: {vac.administered_date} | Due: {vac.next_due_date}</div>
                    <div className="font-mono text-[11px] text-slate-400">Lot: {vac.batch_lot_number}</div>
                    {vac.verified_by_vet && (
                      <div className="text-[11px] text-emerald-700 font-semibold">
                        Signed: {vac.verified_by_vet} on {vac.verified_at?.split('T')[0]}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: BITE & EMERGENCY INCIDENTS */}
      {activeTab === 'incidents' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Community Health & Bite Incident Monitor ({incidents.length})
            </h2>
            <span className="text-xs text-slate-500">
              Municipal dispatch & veterinarian forensic records
            </span>
          </div>

          {incidents.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-800">No active bite or emergency incidents reported.</p>
            </div>
          ) : (
            incidents.map((inc) => (
              <div
                key={inc.id}
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-slate-100 gap-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {inc.case_id || inc.id}
                      </span>
                      <span className="font-bold text-slate-800 text-sm">{inc.pet_name || 'Unidentified Pet'}</span>
                      {inc.petverse_id && (
                        <span className="font-mono text-emerald-700 text-xs font-semibold">({inc.petverse_id})</span>
                      )}
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      Reported on {inc.reported_at?.replace('T', ' ').slice(0, 16)} • Location: <strong>{inc.location}</strong>
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`font-bold uppercase px-2.5 py-0.5 rounded-full text-[11px] ${
                        inc.severity === 'severe'
                          ? 'bg-rose-100 text-rose-800'
                          : inc.severity === 'moderate'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {inc.severity || 'moderate'} • {inc.incident_type}
                    </span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded text-[11px] ${
                        inc.rabies_status === 'current'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      Rabies: {inc.rabies_status?.replace('_', ' ') || 'Unknown'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-2xl text-slate-700 space-y-1">
                  <div className="font-semibold text-slate-800">
                    Reporter: {inc.reporter_name} ({inc.reporter_phone || 'No Phone'}) • Subject: {inc.person_involved || 'Self'}
                  </div>
                  {inc.description && <p className="text-slate-600 italic">&ldquo;{inc.description}&rdquo;</p>}
                </div>

                <div className="flex justify-between items-center pt-1 text-[11px]">
                  <span className="text-slate-500">
                    Medical Care: {inc.medical_attention_sought ? '⚠️ Sought/Planned' : 'Not Specified'}
                  </span>
                  {inc.petverse_id && (
                    <button
                      onClick={() => {
                        setPublicPetverseTarget(inc.petverse_id);
                        setActiveView('public-emergency-view');
                      }}
                      className="text-cyan-700 hover:text-cyan-800 font-bold flex items-center space-x-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Inspect Public Petverse Record</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: LOG CHECKUP FORM */}
      {activeTab === 'log_checkup' && (
        <form onSubmit={handleCheckupSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 max-w-2xl">
          <h2 className="text-base font-bold text-slate-900">Log Certified Clinical Examination</h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Select Patient Pet *</label>
              <select
                value={selectedPetForCheckup}
                onChange={(e) => setSelectedPetForCheckup(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 font-bold bg-white"
              >
                {(pets || []).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.species} • {p.petverse_id})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Exam Date</label>
                <input
                  type="date"
                  required
                  value={checkupForm.date}
                  onChange={(e) => setCheckupForm({ ...checkupForm, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={checkupForm.weight_kg}
                  onChange={(e) => setCheckupForm({ ...checkupForm, weight_kg: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Clinical Findings & Vitals *</label>
              <textarea
                rows={3}
                required
                value={checkupForm.findings}
                onChange={(e) => setCheckupForm({ ...checkupForm, findings: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Treatment & Prescriptions</label>
              <textarea
                rows={2}
                value={checkupForm.treatment}
                onChange={(e) => setCheckupForm({ ...checkupForm, treatment: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Next Follow-Up Date</label>
              <input
                type="date"
                value={checkupForm.follow_up_date}
                onChange={(e) => setCheckupForm({ ...checkupForm, follow_up_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-xs"
              >
                Certify & Record Checkup
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
