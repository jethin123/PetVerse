import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Pill, Plus, Clock, Check, Bell, Calendar, X, AlertCircle } from 'lucide-react';

export const MedicationTrackerPage: React.FC = () => {
  const { pets, selectedPetId, setSelectedPetId, selectedPet, medications, addNewMedication, toggleMedicationActive, addToast } = useApp();
  const [showModal, setShowModal] = useState(false);

  const currentPet = selectedPet || pets[0];
  const petMeds = medications.filter((m) => m.pet_id === currentPet?.id);

  const [formData, setFormData] = useState({
    medication_name: 'Simparica Trio',
    dosage: '1 chewable tablet (10-20kg)',
    frequency: 'Monthly (every 30 days)',
    reminder_time: '09:00 AM',
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    prescribed_by: 'Dr. Elena Rostova, DVM',
    instructions: 'Administer with food. Guards against heartworm, fleas, and ticks.',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addNewMedication({
      ...formData,
      pet_id: currentPet.id,
    });
    setShowModal(false);
  };

  const handleSimulateReminder = (medName: string) => {
    addToast('warning', `⏰ Medication Reminder for ${currentPet.name}`, `Time to administer ${medName}.`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-amber-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Pill className="w-4 h-4" />
            <span>Prescription & Schedule Manager</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Daily Medication Schedules</h1>
          <p className="text-xs text-slate-500">
            Automated dosing reminders and active prescription schedules for {currentPet?.name}.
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
            <span>Add Medication</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {petMeds.length === 0 ? (
          <div className="col-span-2 p-12 text-center bg-slate-50 rounded-3xl border border-slate-200">
            <Pill className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-600">No active medications scheduled.</p>
          </div>
        ) : (
          petMeds.map((med) => (
            <div
              key={med.id}
              className={`p-5 rounded-3xl bg-white border transition-all space-y-3 shadow-xs ${
                med.active ? 'border-amber-200 ring-1 ring-amber-500/10' : 'border-slate-200 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{med.medication_name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {med.dosage} • <strong className="text-slate-800">{med.frequency}</strong>
                  </p>
                </div>

                <button
                  onClick={() => toggleMedicationActive(med.id, !med.active)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    med.active
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {med.active ? 'Active' : 'Completed'}
                </button>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-1.5 font-semibold text-slate-800">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span>Daily Alert Time:</span>
                  </span>
                  <span className="font-bold text-slate-900">{med.reminder_time}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Duration:</span>
                  <span>
                    {med.start_date} → {med.end_date}
                  </span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Prescribed By:</span>
                  <span className="font-medium">{med.prescribed_by}</span>
                </div>
              </div>

              {med.instructions && (
                <p className="text-[11px] text-slate-500 italic bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                  "{med.instructions}"
                </p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => handleSimulateReminder(med.medication_name)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  <Bell className="w-3.5 h-3.5 text-amber-600" />
                  <span>Test Alarm / Push Reminder</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Med Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Schedule Medication</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Medication / Supplement Name *</label>
                <input
                  type="text"
                  required
                  value={formData.medication_name}
                  onChange={(e) => setFormData({ ...formData, medication_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Dosage *</label>
                  <input
                    type="text"
                    required
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Frequency *</label>
                  <input
                    type="text"
                    required
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Reminder Time</label>
                  <input
                    type="text"
                    value={formData.reminder_time}
                    onChange={(e) => setFormData({ ...formData, reminder_time: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    placeholder="e.g. 08:30 AM"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Prescribed By</label>
                  <input
                    type="text"
                    value={formData.prescribed_by}
                    onChange={(e) => setFormData({ ...formData, prescribed_by: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Dosing Instructions</label>
                <textarea
                  rows={2}
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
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
                  Save Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
