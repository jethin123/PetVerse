import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldAlert,
  AlertTriangle,
  FileWarning,
  Plus,
  Hospital,
  Phone,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export const EmergencyIncidentPage: React.FC = () => {
  const { incidents, updateIncidentStatus, currentUser, setEmergencyModalOpen, setPublicPetverseTarget, setActiveView } = useApp();
  const [filter, setFilter] = useState<'all' | 'reported' | 'investigating' | 'quarantined' | 'resolved'>('all');

  const filtered = incidents.filter((i) => {
    if (filter === 'all') return true;
    return i.status === filter;
  });

  const canManageStatus = currentUser?.role === 'veterinarian' || currentUser?.role === 'admin';

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Top Banner with Strict Medical Safety Protocol */}
      <div className="bg-gradient-to-r from-rose-900 via-red-800 to-amber-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-white/20 animate-pulse">
              <ShieldAlert className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="bg-rose-500 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                PUBLIC SAFETY & INCIDENT DESK
              </span>
              <h1 className="text-2xl font-black tracking-tight mt-0.5">
                Emergency & Animal Incident Management
              </h1>
            </div>
          </div>

          <button
            onClick={() => setEmergencyModalOpen(true)}
            className="px-5 py-2.5 bg-white text-rose-900 hover:bg-rose-50 rounded-xl text-xs font-bold shadow-md transition-all self-start sm:self-auto flex items-center space-x-1.5"
          >
            <FileWarning className="w-4 h-4 text-rose-600" />
            <span>Report New Bite / Incident</span>
          </button>
        </div>

        {/* Mandatory Safety Guidance Text */}
        <div className="bg-black/30 p-4 rounded-2xl border border-white/15 text-xs space-y-1.5 leading-relaxed">
          <p className="font-bold text-rose-200 uppercase tracking-wide flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            Official Healthcare & Regulatory Advisory:
          </p>
          <p className="text-white font-semibold">
            Animal bites and scratches can require urgent medical assessment. Seek medical care promptly and follow
            advice from qualified healthcare professionals.
          </p>
          <p className="text-rose-100/90 text-[11px]">
            Petverse helps pet owners keep vaccinations and health records up to date and provides verified health
            information during emergencies. Even if rabies vaccination is current, secondary bacterial infections
            (Pasteurella, Capnocytophaga) and tetanus exposure must be evaluated by a medical doctor.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          {(['all', 'reported', 'investigating', 'quarantined', 'resolved'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                filter === tab ? 'bg-white text-rose-900 font-bold shadow-xs' : 'text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 font-medium">{filtered.length} Cases Logged</span>
      </div>

      {/* Incidents List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-700">No active incidents matching this status filter.</p>
          </div>
        ) : (
          filtered.map((inc) => (
            <div
              key={inc.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                <div className="flex items-center space-x-3">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      inc.status === 'resolved'
                        ? 'bg-emerald-500'
                        : inc.status === 'quarantined'
                        ? 'bg-rose-600'
                        : 'bg-amber-500 animate-pulse'
                    }`}
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-extrabold text-slate-900 text-base capitalize">
                        {inc.incident_type} Case • {inc.pet_name || 'Unidentified Animal'}
                      </h3>
                      <span className="font-mono text-xs text-emerald-700 font-bold">{inc.petverse_id}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Reported {inc.timestamp} at <strong className="text-slate-700">{inc.location}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 self-start sm:self-auto">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                      inc.status === 'resolved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : inc.status === 'quarantined'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    Status: {inc.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="flex flex-wrap gap-4 text-slate-600 pb-2 border-b border-slate-200/60">
                  <div>
                    Reporter: <strong className="text-slate-900">{inc.reporter_name}</strong>
                  </div>
                  {inc.reporter_phone && (
                    <div>
                      Phone: <strong className="font-mono text-slate-900">{inc.reporter_phone}</strong>
                    </div>
                  )}
                  <div>
                    Rabies Status at Incident:{' '}
                    <strong
                      className={`uppercase ${
                        inc.rabies_status_at_incident === 'current' ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {inc.rabies_status_at_incident}
                    </strong>
                  </div>
                  <div>
                    Medical Attention Sought:{' '}
                    <strong className={inc.medical_attention_sought ? 'text-emerald-700' : 'text-amber-700'}>
                      {inc.medical_attention_sought ? 'Yes (Confirmed)' : 'No / Unknown'}
                    </strong>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-slate-700 block mb-1">Circumstances / Narrative:</span>
                  <p className="text-slate-600 leading-relaxed">{inc.description}</p>
                </div>

                {inc.veterinary_notes && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="font-bold text-slate-800 block text-xs">
                      Attending Veterinarian Observation & Quarantine Notes:
                    </span>
                    <p className="text-slate-600 italic text-xs">{inc.veterinary_notes}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  onClick={() => {
                    setPublicPetverseTarget(inc.petverse_id);
                    setActiveView('public-emergency-view');
                  }}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verify Pet ID & Public Emergency Ledger</span>
                </button>

                {canManageStatus && (
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase">Update Status:</span>
                    <select
                      value={inc.status}
                      onChange={(e) => updateIncidentStatus(inc.id, e.target.value)}
                      className="text-xs font-bold bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 focus:outline-none"
                    >
                      <option value="reported">Reported</option>
                      <option value="investigating">Under Investigation</option>
                      <option value="quarantined">10-Day Quarantine Hold</option>
                      <option value="resolved">Medically Cleared / Resolved</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
