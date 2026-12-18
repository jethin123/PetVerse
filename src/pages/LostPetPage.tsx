import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  AlertTriangle,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  Plus,
  Eye,
  Send,
  X,
  Share2,
} from 'lucide-react';

export const LostPetPage: React.FC = () => {
  const { lostPets, reportLostPet, submitSighting, markLostPetFound, pets, currentUser, addToast } = useApp();
  const [filter, setFilter] = useState<'all' | 'active' | 'found'>('active');
  const [showReportModal, setShowReportModal] = useState(false);
  const [activeSightingModal, setActiveSightingModal] = useState<string | null>(null);

  // Sighting form
  const [sightingForm, setSightingForm] = useState({
    location: '',
    details: '',
    reporter_contact: currentUser?.phone || '+1 (555) 000-0000',
  });

  // Report Lost Pet form
  const [lostForm, setLostForm] = useState({
    pet_name: pets[0]?.name || '',
    species: pets[0]?.species || 'dog',
    breed: pets[0]?.breed || '',
    photo_url: pets[0]?.photo_url || 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop&q=80',
    last_seen_location: 'Central Park West entrance',
    contact_phone: currentUser?.phone || '+1 (555) 234-5678',
    reward_notes: '$250 reward for safe return.',
    additional_notes: 'Wearing a blue reflective Petverse collar with QR medallion.',
  });

  const filtered = lostPets.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'active') return p.status === 'lost' || p.status === 'sighted';
    return p.status === 'found';
  });

  const handleCreateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    await reportLostPet({
      ...lostForm,
      owner_id: currentUser?.id || 'owner_1',
      owner_name: currentUser?.name || 'Pet Owner',
      status: 'lost',
    });
    setShowReportModal(false);
  };

  const handleSightingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSightingModal) return;
    await submitSighting(activeSightingModal, sightingForm);
    setActiveSightingModal(null);
    setSightingForm({ location: '', details: '', reporter_contact: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-rose-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Search className="w-4 h-4" />
            <span>Community Safety Network</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Lost & Found Pet Recovery</h1>
          <p className="text-xs text-slate-500">
            Real-time neighborhood alerts, verified collar QR coordinates, and crowd-sourced sightings.
          </p>
        </div>

        <button
          onClick={() => setShowReportModal(true)}
          className="flex items-center space-x-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-600/20 transition-all self-start sm:self-auto"
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Broadcast Lost Pet Alert</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold max-w-xs">
        <button
          onClick={() => setFilter('active')}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            filter === 'active' ? 'bg-white text-rose-700 font-bold shadow-xs' : 'text-slate-600'
          }`}
        >
          Active Searches
        </button>
        <button
          onClick={() => setFilter('found')}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            filter === 'found' ? 'bg-white text-emerald-700 font-bold shadow-xs' : 'text-slate-600'
          }`}
        >
          Reunited 🎉
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            filter === 'all' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-600'
          }`}
        >
          All
        </button>
      </div>

      {/* Lost Pets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((report) => (
          <div
            key={report.id}
            className={`rounded-3xl bg-white border overflow-hidden shadow-xs space-y-4 ${
              report.status === 'found' ? 'border-emerald-300' : 'border-rose-200 ring-1 ring-rose-500/10'
            }`}
          >
            <div className="relative h-48 bg-slate-100">
              <img src={report.photo_url} alt={report.pet_name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />

              <div className="absolute top-3 left-3">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    report.status === 'found'
                      ? 'bg-emerald-500 text-white'
                      : report.status === 'sighted'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-rose-600 text-white animate-pulse'
                  }`}
                >
                  {report.status === 'found'
                    ? 'REUNITED WITH FAMILY'
                    : report.status === 'sighted'
                    ? 'RECENTLY SIGHTED'
                    : 'SEARCH BROADCAST ACTIVE'}
                </span>
              </div>

              {report.reward_notes && (
                <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full text-[11px] font-black">
                  {report.reward_notes}
                </div>
              )}

              <div className="absolute bottom-3 left-4 right-4 text-white">
                <h3 className="text-2xl font-black">{report.pet_name}</h3>
                <p className="text-xs text-slate-300">
                  {report.breed} • {report.species} • Contact: {report.owner_name}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 space-y-3 text-xs">
              <div className="flex items-center space-x-2 text-slate-600">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>
                  Last Seen: <strong className="text-slate-900">{report.last_seen_location}</strong> on{' '}
                  {report.last_seen_date}
                </span>
              </div>

              {report.additional_notes && (
                <p className="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                  "{report.additional_notes}"
                </p>
              )}

              {/* Sightings Timeline */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-emerald-600" />
                    Verified Citizen Sightings ({(report.sightings || []).length})
                  </span>
                  {report.status !== 'found' && (
                    <button
                      onClick={() => setActiveSightingModal(report.id)}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      + Report Sighting
                    </button>
                  )}
                </div>

                {(report.sightings || []).map((s, idx) => (
                  <div key={idx} className="p-2.5 bg-emerald-50/50 rounded-xl border border-emerald-100 text-[11px]">
                    <div className="flex justify-between font-semibold text-slate-800">
                      <span>📍 {s.location}</span>
                      <span className="text-slate-400">{s.date || (s as any).time}</span>
                    </div>
                    <p className="text-slate-600 mt-0.5">{s.details}</p>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <a
                  href={`tel:${report.contact_phone}`}
                  className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {report.contact_phone}</span>
                </a>

                {report.status !== 'found' && (
                  <button
                    onClick={() => markLostPetFound(report.id)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold"
                  >
                    Mark Reunited 🎉
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Sighting Modal */}
      {activeSightingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Submit Sighting Location</h3>
              <button onClick={() => setActiveSightingModal(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSightingSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Where did you see this pet? *</label>
                <input
                  type="text"
                  required
                  placeholder="Street name, landmark, intersection..."
                  value={sightingForm.location}
                  onChange={(e) => setSightingForm({ ...sightingForm, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Details & Heading</label>
                <textarea
                  rows={2}
                  placeholder="Running toward the fountain, collar visible, calm..."
                  value={sightingForm.details}
                  onChange={(e) => setSightingForm({ ...sightingForm, details: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Your Phone Number (Optional)</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={sightingForm.reporter_contact}
                  onChange={(e) => setSightingForm({ ...sightingForm, reporter_contact: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveSightingModal(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold shadow-xs hover:bg-emerald-700"
                >
                  Alert Owner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Broadcast Lost Pet Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Broadcast Lost Pet Alert</h3>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateReport} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pet Name *</label>
                  <input
                    type="text"
                    required
                    value={lostForm.pet_name}
                    onChange={(e) => setLostForm({ ...lostForm, pet_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Breed *</label>
                  <input
                    type="text"
                    required
                    value={lostForm.breed}
                    onChange={(e) => setLostForm({ ...lostForm, breed: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Last Seen Location *</label>
                <input
                  type="text"
                  required
                  placeholder="Street, park, or intersection"
                  value={lostForm.last_seen_location}
                  onChange={(e) => setLostForm({ ...lostForm, last_seen_location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    value={lostForm.contact_phone}
                    onChange={(e) => setLostForm({ ...lostForm, contact_phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Reward (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. $250 Reward"
                    value={lostForm.reward_notes}
                    onChange={(e) => setLostForm({ ...lostForm, reward_notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Distinguishing Features & Collar Details</label>
                <textarea
                  rows={2}
                  value={lostForm.additional_notes}
                  onChange={(e) => setLostForm({ ...lostForm, additional_notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 text-white rounded-xl font-bold shadow-xs hover:bg-rose-700"
                >
                  Broadcast Alert Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
