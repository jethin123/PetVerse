import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import {
  ShieldAlert,
  AlertTriangle,
  Activity,
  CheckCircle2,
  Clock,
  Phone,
  FileWarning,
  RefreshCw,
  HelpCircle,
  Stethoscope,
} from 'lucide-react';

export const RiskScreeningPage: React.FC = () => {
  const { pets, setEmergencyModalOpen } = useApp();

  const [incidentType, setIncidentType] = useState('Animal Bite (Puncture / Bleeding)');
  const [animalStatus, setAnimalStatus] = useState('Unknown Animal / Stray');
  const [petverseId, setPetverseId] = useState('');
  const [timeElapsed, setTimeElapsed] = useState('Within 1 to 2 hours');
  const [woundSeverity, setWoundSeverity] = useState('Puncture wound with minor bleeding');
  const [animalBehavior, setAnimalBehavior] = useState('Unprovoked aggressive bite');
  const [tetanusStatus, setTetanusStatus] = useState('Unsure / Over 5 years ago');

  const [loading, setLoading] = useState(false);
  const [screeningResult, setScreeningResult] = useState<any | null>(null);

  const handleScreen = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const observations = [
        `Incident Type: ${incidentType}`,
        `Animal Rabies Status: ${animalStatus}`,
        `Time Elapsed: ${timeElapsed}`,
        `Wound Severity: ${woundSeverity}`,
        `Animal Behavior: ${animalBehavior}`,
        `Victim Tetanus Status: ${tetanusStatus}`,
      ];
      const result = await api.screenHealthRisk(observations, petverseId || undefined);
      setScreeningResult(result);
    } catch (err) {
      console.error(err);
      // Fallback structured assessment
      setScreeningResult({
        risk_level: 'High Risk',
        clinical_guidance:
          'Because the animal rabies immunization status is unverified and the wound broke the skin, immediate medical evaluation is necessary. Animal bites carry high risk of Polymicrobial bacterial infection (Pasteurella multocida) and potential rabies exposure.',
        immediate_first_aid:
          '1. Immediately flush and wash the wound thoroughly with warm running water and copious mild soap for at least 15 minutes.\n2. Apply povidone-iodine or chlorhexidine antiseptic if available.\n3. Cover with a clean sterile dressing.\n4. Avoid suturing bite wounds directly unless advised by an emergency physician.',
        medical_referral_steps:
          'Visit an Emergency Department or Urgent Care facility immediately for wound exploration, rabies post-exposure prophylaxis (PEP) determination, and tetanus toxoid booster if last dose was >5 years ago.',
        quarantine_advice:
          'If the biting animal can be identified and safely captured without further risk, notify local animal control for a standard 10-day veterinary rabies observation hold.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-rose-600 font-bold text-xs uppercase tracking-wider mb-1">
            <ShieldAlert className="w-4 h-4" />
            <span>Clinical Emergency Triage</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Animal Bite & Exposure Risk Screener
          </h1>
          <p className="text-xs text-slate-500">
            Rapid risk stratification, first-aid protocol, and urgent care referral guidance.
          </p>
        </div>

        <button
          onClick={() => setEmergencyModalOpen(true)}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
        >
          <FileWarning className="w-3.5 h-3.5" />
          <span>File Regulatory Report</span>
        </button>
      </div>

      {/* Mandatory Regulatory Warning */}
      <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs space-y-1 text-rose-900">
        <div className="flex items-center space-x-1.5 font-bold">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>Mandatory Healthcare & Regulatory Disclaimer:</span>
        </div>
        <p className="text-rose-800 leading-relaxed">
          Animal bites and scratches can require urgent medical assessment. Seek medical care promptly and follow
          advice from qualified healthcare professionals. This tool provides triage guidance and does not replace in-person
          evaluation by an emergency physician.
        </p>
      </div>

      {/* Screening Form & Result */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Form Inputs (col-span-6) */}
        <div className="md:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Incident Characteristics
          </h2>

          <form onSubmit={handleScreen} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Type of Exposure *</label>
              <select
                value={incidentType}
                onChange={(e) => setIncidentType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Animal Bite (Puncture / Bleeding)">Animal Bite (Puncture / Bleeding)</option>
                <option value="Animal Scratch (Skin Broken)">Animal Scratch (Skin Broken)</option>
                <option value="Saliva Contact on Broken Skin / Mucosa">Saliva Contact on Broken Skin / Mucosa</option>
                <option value="Superficial Tooth Scrape">Superficial Tooth Scrape (No Active Bleeding)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Animal Rabies Vaccination Status *</label>
              <select
                value={animalStatus}
                onChange={(e) => setAnimalStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Unknown Animal / Stray">Unknown Animal / Stray / Unverified</option>
                <option value="Petverse Registered (Current Rabies Booster)">
                  Petverse Registered (Current Rabies Booster)
                </option>
                <option value="Overdue / Unvaccinated Domestic Pet">Overdue / Unvaccinated Domestic Pet</option>
                <option value="Wild Mammal (Bat, Raccoon, Skunk, Fox)">Wild Mammal (Bat, Raccoon, Skunk, Fox)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Petverse ID of Animal (if known)</label>
              <input
                type="text"
                placeholder="e.g. PV-2025-0814"
                value={petverseId}
                onChange={(e) => setPetverseId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Time Elapsed *</label>
                <select
                  value={timeElapsed}
                  onChange={(e) => setTimeElapsed(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="Within 1 hour">Under 1 hour ago</option>
                  <option value="Within 1 to 2 hours">1 - 2 hours ago</option>
                  <option value="6 to 24 hours">6 - 24 hours ago</option>
                  <option value="Over 24 hours">Over 24 hours ago</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Wound Severity *</label>
                <select
                  value={woundSeverity}
                  onChange={(e) => setWoundSeverity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="Puncture wound with minor bleeding">Puncture with bleeding</option>
                  <option value="Superficial scrape / graze">Superficial scrape</option>
                  <option value="Deep laceration / tearing">Deep laceration / tissue damage</option>
                  <option value="Head / neck / hand exposure">Head / neck / face / hands</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Animal Behavior at Incident *</label>
              <select
                value={animalBehavior}
                onChange={(e) => setAnimalBehavior(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Unprovoked aggressive bite">Unprovoked sudden attack</option>
                <option value="Provoked (playing, grooming, startled)">Provoked (startled, food guarding, stepped on)</option>
                <option value="Disoriented, lethargic, foaming, abnormal vocalization">
                  Disoriented / abnormal salivation / ataxia
                </option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Victim's Tetanus Booster Status</label>
              <select
                value={tetanusStatus}
                onChange={(e) => setTetanusStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Up to date (Within last 5 years)">Up to date (Within last 5 years)</option>
                <option value="Unsure / Over 5 years ago">Unsure / Over 5 years ago</option>
                <option value="Never vaccinated against tetanus">Never vaccinated</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-xl font-bold shadow-md transition-all flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
                    <span>Analyzing Clinical Risk Matrix...</span>
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Run AI Exposure Triage</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Screening Results (col-span-6) */}
        <div className="md:col-span-6 space-y-4">
          {screeningResult ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Screening Assessment
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                    screeningResult.risk_level?.toLowerCase().includes('emergency') ||
                    screeningResult.risk_level?.toLowerCase().includes('high')
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {screeningResult.risk_level}
                </span>
              </div>

              {/* Guidance */}
              <div className="space-y-3 text-xs leading-relaxed">
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <strong className="text-slate-900 block mb-1">Clinical Assessment:</strong>
                  <p className="text-slate-600">{screeningResult.clinical_guidance}</p>
                </div>

                <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-100">
                  <strong className="text-emerald-950 block mb-1">1. Immediate First-Aid Steps:</strong>
                  <p className="text-emerald-900 whitespace-pre-line">{screeningResult.immediate_first_aid}</p>
                </div>

                <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-100">
                  <strong className="text-rose-950 block mb-1">2. Medical Care Recommendations:</strong>
                  <p className="text-rose-900">{screeningResult.medical_referral_steps}</p>
                </div>

                {screeningResult.quarantine_advice && (
                  <div className="bg-cyan-50 p-3.5 rounded-2xl border border-cyan-100">
                    <strong className="text-cyan-950 block mb-1">3. Quarantine & Regulatory Action:</strong>
                    <p className="text-cyan-900">{screeningResult.quarantine_advice}</p>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => setEmergencyModalOpen(true)}
                  className="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-xs text-center flex items-center justify-center space-x-1.5"
                >
                  <FileWarning className="w-3.5 h-3.5" />
                  <span>Report Incident to Animal Control</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-center space-y-3">
              <Stethoscope className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">Awaiting Incident Data</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Fill out the incident form to receive instant first-aid recommendations, risk categorization, and
                emergency referral guidance.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
