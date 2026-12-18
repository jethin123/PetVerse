import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Stethoscope, Plus, Calendar, Weight, Activity, X, Clock } from 'lucide-react';

export const CheckupTrackerPage: React.FC = () => {
  const { pets, selectedPetId, setSelectedPetId, selectedPet, vetRecords, addNewCheckup } = useApp();
  const [showModal, setShowModal] = useState(false);

  const currentPet = selectedPet || pets[0];
  const petRecords = vetRecords.filter((r) => r.pet_id === currentPet?.id);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    clinic_name: 'Metro Pet Wellness Hospital',
    veterinarian_name: 'Dr. Elena Rostova, DVM',
    weight_kg: currentPet?.weight_kg || 28.5,
    findings: 'Physical exam clear. Coat shiny, gums pink, lungs clear, heart rate normal. Recommended dental chew regimen.',
    treatment: 'Preventive dental cleaning, ear flush, and nail trim.',
    follow_up_date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addNewCheckup({
      ...formData,
      pet_id: currentPet.id,
    });
    setShowModal(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Stethoscope className="w-4 h-4" />
            <span>Clinical Wellness History</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Veterinary Checkups & Physicals</h1>
          <p className="text-xs text-slate-500">
            Recorded clinical examinations, weight logs, and veterinary findings for {currentPet?.name}.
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
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Log Checkup</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {petRecords.length === 0 ? (
          <div className="p-12 text-center bg-slate-50 rounded-3xl border border-slate-200">
            <Stethoscope className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-600">No veterinary checkup records on file.</p>
          </div>
        ) : (
          petRecords.map((rec) => (
            <div key={rec.id} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{rec.clinic_name}</h3>
                    <p className="text-xs text-slate-500">
                      Examined by <strong className="text-slate-800">{rec.veterinarian_name}</strong> on {rec.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 self-start sm:self-auto">
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-xl">
                    Weight: {rec.weight_kg} kg
                  </span>
                  {rec.follow_up_date && (
                    <span className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1 rounded-xl">
                      Next Follow-up: {rec.follow_up_date}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="font-bold text-slate-700 block mb-1">Clinical Findings & Vitals:</span>
                  <p className="text-slate-600 leading-relaxed">{rec.findings}</p>
                </div>

                {rec.treatment && (
                  <div className="p-3.5 rounded-2xl bg-cyan-50/50 border border-cyan-100">
                    <span className="font-bold text-cyan-900 block mb-1">Administered Treatment & Advice:</span>
                    <p className="text-cyan-800 leading-relaxed">{rec.treatment}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Record Veterinary Examination</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Examination Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.weight_kg}
                    onChange={(e) => setFormData({ ...formData, weight_kg: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Veterinary Clinic</label>
                  <input
                    type="text"
                    required
                    value={formData.clinic_name}
                    onChange={(e) => setFormData({ ...formData, clinic_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Attending Vet Name</label>
                  <input
                    type="text"
                    required
                    value={formData.veterinarian_name}
                    onChange={(e) => setFormData({ ...formData, veterinarian_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Clinical Findings *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.findings}
                  onChange={(e) => setFormData({ ...formData, findings: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Treatment / Recommendations</label>
                <textarea
                  rows={2}
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Recommended Follow-up Date</label>
                <input
                  type="date"
                  value={formData.follow_up_date}
                  onChange={(e) => setFormData({ ...formData, follow_up_date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold shadow-xs hover:bg-emerald-700"
                >
                  Save Checkup
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
