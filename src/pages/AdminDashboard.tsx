import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Building2,
  Users,
  AlertTriangle,
  FileText,
  Activity,
  Printer,
  CheckCircle2,
  Clock,
  ExternalLink,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { adminStats, incidents, updateIncidentStatus, addToast, setPublicPetverseTarget, setActiveView } = useApp();
  const [selectedDistrict, setSelectedDistrict] = useState('All Sectors');

  const quarantinedIncidents = incidents.filter((i) => i.status === 'quarantined');

  const handleReleaseQuarantine = async (incId: string) => {
    await updateIncidentStatus(incId, 'resolved', '10-day quarantine observation period completed without clinical signs of rabies. Released by Public Health Officer.');
    addToast('success', 'Quarantine Cleared', 'Incident medically closed and animal released.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-zinc-900 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                GOVERNMENT & PUBLIC HEALTH DESK
              </span>
              <span className="text-xs text-slate-300">Metropolitan Animal Control Jurisdiction</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Public Health Rabies & Disease Surveillance
            </h1>
            <p className="text-xs text-slate-300">
              Real-time regional canine/feline vaccination ledger and bite incident quarantine oversight.
            </p>
          </div>

          <button
            onClick={() => {
              window.print();
              addToast('info', 'Report Generated', 'Municipal surveillance audit report generated for printing.');
            }}
            className="flex items-center space-x-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all border border-white/20 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4 text-emerald-400" />
            <span>Generate Official Audit</span>
          </button>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Rabies Compliance
          </span>
          <div className="text-2xl font-black text-emerald-700">{adminStats?.rabies_compliance_rate || 94.8}%</div>
          <p className="text-[11px] text-slate-500 font-medium">Above 90% WHO Herd Threshold</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Registered Ledger Pets
          </span>
          <div className="text-2xl font-black text-slate-900">{adminStats?.total_registered_pets || 1420}</div>
          <p className="text-[11px] text-emerald-600 font-medium">Digital ID Tags Issued</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Under Quarantine
          </span>
          <div className="text-2xl font-black text-rose-600">{quarantinedIncidents.length}</div>
          <p className="text-[11px] text-slate-500 font-medium">10-Day Observation Holds</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Certified Providers
          </span>
          <div className="text-2xl font-black text-slate-900">{adminStats?.verified_providers_count || 32}</div>
          <p className="text-[11px] text-slate-500 font-medium">Vets & Transit Operators</p>
        </div>
      </div>

      {/* Quarantine Hold Operations */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              Active Bite Quarantine Holds (Mandatory 10-Day Rule)
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            {quarantinedIncidents.length} Hold(s) Enforced
          </span>
        </div>

        {quarantinedIncidents.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-700">No animals currently under quarantine hold.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {quarantinedIncidents.map((inc) => (
              <div
                key={inc.id}
                className="p-4 rounded-2xl bg-rose-50/40 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <strong className="text-slate-900 text-sm">
                      {inc.pet_name || 'Animal'} ({inc.petverse_id})
                    </strong>
                    <span className="bg-rose-600 text-white font-black text-[9px] uppercase px-2 py-0.5 rounded">
                      Quarantine Active
                    </span>
                  </div>
                  <p className="text-slate-600">
                    Bite incident logged on {inc.timestamp} at {inc.location}.
                  </p>
                  <p className="text-slate-500 italic">Notes: "{inc.veterinary_notes || inc.description}"</p>
                </div>

                <div className="flex items-center space-x-2 self-start sm:self-auto">
                  <button
                    onClick={() => {
                      setPublicPetverseTarget(inc.petverse_id);
                      setActiveView('public-emergency-view');
                    }}
                    className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl font-semibold flex items-center space-x-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Record</span>
                  </button>
                  <button
                    onClick={() => handleReleaseQuarantine(inc.id)}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-xs transition-colors"
                  >
                    Release & Clear
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Regional Rabies Compliance By District */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
          Regional Rabies Immunization Coverage by District
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          {[
            { district: 'Downtown Metro & Waterfront', coverage: 96.4, status: 'Optimal', count: 620 },
            { district: 'Northside Parks & Suburbs', coverage: 94.1, status: 'Optimal', count: 480 },
            { district: 'East Valley Rural Fringe', coverage: 89.2, status: 'Monitor', count: 320 },
          ].map((d, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="flex justify-between font-bold text-slate-800">
                <span>{d.district}</span>
                <span className={d.coverage >= 90 ? 'text-emerald-700' : 'text-amber-700'}>
                  {d.coverage}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full ${d.coverage >= 90 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${d.coverage}%` }}
                />
              </div>
              <div className="flex justify-between text-slate-400 text-[11px]">
                <span>{d.count} Registered Pets</span>
                <span className="font-semibold uppercase">{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
