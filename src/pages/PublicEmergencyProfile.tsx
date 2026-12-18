import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import {
  ShieldAlert,
  ShieldCheck,
  Phone,
  Hospital,
  AlertTriangle,
  ArrowLeft,
  MapPin,
  Clock,
  ExternalLink,
  HelpCircle,
  FileWarning,
} from 'lucide-react';

export const PublicEmergencyProfile: React.FC = () => {
  const { publicPetverseTarget, setActiveView, setEmergencyModalOpen, addToast } = useApp();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sightingOpen, setSightingOpen] = useState(false);
  const [sightingLocation, setSightingLocation] = useState('');
  const [sightingDetails, setSightingDetails] = useState('');
  const [sightingContact, setSightingContact] = useState('');
  const [submittingSighting, setSubmittingSighting] = useState(false);

  const identifier = publicPetverseTarget || 'PV-DOG-8F42A1';

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getPublicPetProfile(identifier)
      .then((data) => setProfile(data))
      .catch((err) => {
        console.error(err);
        setError('Unable to load Petverse digital identity record for this pet.');
      })
      .finally(() => setLoading(false));
  }, [identifier]);

  const handleReportSighting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sightingLocation) {
      addToast('warning', 'Missing Location', 'Please provide location details.');
      return;
    }
    try {
      setSubmittingSighting(true);
      await api.reportPublicSighting(profile.petverse_id, {
        location: sightingLocation,
        details: sightingDetails,
        contact: sightingContact,
      });
      setSightingOpen(false);
      setSightingLocation('');
      setSightingDetails('');
      setSightingContact('');
      addToast('success', 'Found Pet Notice Sent', 'Owner alerted with verified location sighting.');
    } catch (err: any) {
      addToast('error', 'Report Sighting Failed', err.message);
    } finally {
      setSubmittingSighting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold tracking-wide text-slate-300">
            Accessing Petverse Verified Emergency Ledger...
          </p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Pet Record Not Found</h2>
          <p className="text-xs text-slate-600">{error || 'Could not locate active emergency token.'}</p>
          <button
            onClick={() => setActiveView('dashboard')}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold"
          >
            Return to Petverse Home
          </button>
        </div>
      </div>
    );
  }

  const isRabiesCurrent = profile.rabies_status === 'current';
  const isRabiesDueSoon = profile.rabies_status === 'due_soon';
  const isMissing = profile.is_missing || profile.lost_status === 'missing';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {/* Top emergency bar */}
      <div className={`px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between ${
        isMissing ? 'bg-amber-600 animate-pulse' : 'bg-rose-600'
      }`}>
        <div className="flex items-center space-x-2 mx-auto">
          <ShieldAlert className="w-4 h-4" />
          <span>
            {isMissing
              ? '🚨 THIS PET IS REPORTED MISSING • CITIZEN SEARCH ASSISTANCE ACTIVE'
              : 'PETVERSE PUBLIC EMERGENCY PROFILE • SECURE SCAN VERIFIED'}
          </span>
        </div>
        <button
          onClick={() => setActiveView('dashboard')}
          className="text-xs bg-black/20 hover:bg-black/40 px-2.5 py-1 rounded-lg text-white font-medium transition-colors"
        >
          App Home
        </button>
      </div>

      <div className="max-w-xl mx-auto px-4 pt-6 space-y-6">
        {/* Active Missing Pet Alert Banner if reported lost */}
        {isMissing && (
          <div className="p-4 bg-amber-500/20 border-2 border-amber-500 rounded-3xl text-amber-200 space-y-2">
            <div className="flex items-center space-x-2 font-bold text-amber-300 text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>THIS PET IS REPORTED MISSING</span>
            </div>
            <p className="text-xs leading-relaxed text-amber-100">
              {profile.lost_report_details || `${profile.name} is currently reported missing by their owner. If you have found or seen this pet, please report a sighting or contact the owner below.`}
            </p>
            <button
              onClick={() => setSightingOpen(true)}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center space-x-2"
            >
              <MapPin className="w-4 h-4" />
              <span>REPORT FOUND PET / SIGHTING NOW</span>
            </button>
          </div>
        )}

        {/* Main Pet Identity Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-800">
            <img src={profile.photo_url} alt={profile.name} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90 text-white backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                Registered Petverse ID
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <h1 className="text-3xl font-extrabold text-white tracking-tight">{profile.name}</h1>
                  <p className="text-sm font-mono text-emerald-400 font-semibold">{profile.petverse_id}</p>
                </div>
                <div className="text-right text-xs text-slate-300">
                  <span className="font-semibold capitalize text-white">{profile.species}</span> • {profile.breed}
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* Essential stats strip */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Age</div>
                <div className="text-xs font-semibold text-white mt-0.5">{profile.age_display}</div>
              </div>
              <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Sex / Color</div>
                <div className="text-xs font-semibold text-white mt-0.5 capitalize">
                  {profile.sex} • {profile.color}
                </div>
              </div>
              <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Microchip</div>
                <div className="text-xs font-semibold text-white mt-0.5">
                  {profile.microchip_present ? '✓ Registered' : 'Not recorded'}
                </div>
              </div>
            </div>

            {/* Rabies Immunization Status Card */}
            <div
              className={`p-4 rounded-2xl border ${
                isRabiesCurrent
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                  : isRabiesDueSoon
                  ? 'bg-amber-950/40 border-amber-500/50 text-amber-100'
                  : 'bg-rose-950/40 border-rose-500/50 text-rose-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck
                    className={`w-5 h-5 ${
                      isRabiesCurrent ? 'text-emerald-400' : isRabiesDueSoon ? 'text-amber-400' : 'text-rose-400'
                    }`}
                  />
                  <h3 className="font-bold text-sm tracking-wide text-white">RABIES VACCINATION STATUS</h3>
                </div>
                <span
                  className={`text-xs uppercase font-extrabold px-2.5 py-0.5 rounded-full ${
                    isRabiesCurrent
                      ? 'bg-emerald-500 text-slate-950'
                      : isRabiesDueSoon
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {profile.rabies_status.replace('_', ' ')}
                </span>
              </div>

              <div className="mt-3 text-xs space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span>Last Administered:</span>
                  <span className="font-semibold text-white">{profile.rabies_last_administered}</span>
                </div>
                <div className="flex justify-between">
                  <span>Renewal Schedule:</span>
                  <span className="font-semibold text-white">{profile.rabies_next_due}</span>
                </div>
                <div className="flex justify-between">
                  <span>Clinical Certification:</span>
                  <span className="font-semibold text-emerald-300">
                    {profile.rabies_verified ? '✓ Verified by Registered Veterinarian' : 'Owner Recorded'}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-700/50">
                  <span>Supervising Clinic:</span>
                  <span>{profile.verified_clinic}</span>
                </div>
              </div>
            </div>

            {/* MANDATORY MEDICAL SAFETY DIRECTIVE */}
            <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-600/60 text-xs space-y-2">
              <div className="flex items-center space-x-2 text-rose-400 font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Urgent Health & Safety Guidance</span>
              </div>
              <p className="text-rose-200 font-bold leading-relaxed">
                Vaccination helps reduce preventable rabies risk, but does not guarantee zero risk. Any bite or scratch should be assessed promptly by an appropriate healthcare professional.
              </p>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Petverse provides verified clinical identity and immunization histories to assist healthcare providers during emergencies. Animal encounters require professional clinical assessment.
              </p>
            </div>

            {/* Medical Alerts */}
            {profile.medical_alert_notes && (
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-xs">
                <span className="font-bold text-slate-400 block mb-0.5">Known Allergies / Special Needs:</span>
                <p className="text-slate-200">{profile.medical_alert_notes}</p>
              </div>
            )}

            {/* Emergency Actions */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Emergency Instructions: Contact the owner or veterinarian
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={`tel:${profile.emergency_contact_phone}`}
                  className="flex items-center justify-center space-x-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-lg transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Owner ({profile.emergency_contact_name})</span>
                </a>

                <button
                  onClick={() => setEmergencyModalOpen(true)}
                  className="flex items-center justify-center space-x-2 py-3 px-4 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs shadow-lg transition-colors"
                >
                  <FileWarning className="w-4 h-4" />
                  <span>Report Bite / Incident</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() => setSightingOpen(!sightingOpen)}
                  className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-xs border border-slate-700 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Report Found Pet / Sighting</span>
                </button>

                <a
                  href="tel:+15558901234"
                  className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-xs border border-slate-700 transition-colors"
                >
                  <Hospital className="w-4 h-4 text-cyan-400" />
                  <span>Contact Clinic Hotline</span>
                </a>
              </div>
            </div>

            {/* Found Pet Inline Form */}
            {sightingOpen && (
              <form
                onSubmit={handleReportSighting}
                className="p-4 bg-slate-800 rounded-2xl border border-slate-700 space-y-3 text-xs animate-in fade-in"
              >
                <div className="font-bold text-white text-sm">Submit Found Pet Location</div>
                <div>
                  <label className="block text-slate-300 mb-1">Where did you spot {profile.name}? *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Corner of 5th Ave and Pine St"
                    value={sightingLocation}
                    onChange={(e) => setSightingLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Observation / Pet Condition</label>
                  <input
                    type="text"
                    placeholder="Appears calm, with collar, resting in shade..."
                    value={sightingDetails}
                    onChange={(e) => setSightingDetails(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Your Contact Phone (optional)</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={sightingContact}
                    onChange={(e) => setSightingContact(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div className="flex justify-end space-x-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSightingOpen(false)}
                    className="px-3 py-1.5 bg-slate-700 text-slate-300 rounded-lg font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingSighting}
                    className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-500"
                  >
                    {submittingSighting ? 'Alerting Owner...' : 'Send Location Sighting'}
                  </button>
                </div>
              </form>
            )}

            {/* Privacy notice */}
            <div className="text-center pt-3 border-t border-slate-800 text-[11px] text-slate-300 space-y-1">
              <p>🔒 Petverse Controlled Access: Sensitive records and full address withheld for owner security.</p>
              <p className="font-mono text-slate-400">Ledger ID: {profile.petverse_id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
