import React, { useEffect, useState, useRef } from 'react';
import QRCode from 'qrcode';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  QrCode,
  Download,
  Printer,
  Copy,
  Check,
  ExternalLink,
  Phone,
  AlertTriangle,
  Lock,
  Share2,
  Radio,
} from 'lucide-react';
import {
  calculateVaccineStatus,
  calculatePetCareScore,
  MEDICAL_SAFETY_DISCLAIMERS,
} from '../utils/healthCalculations';

export const DigitalPetIdentityPage: React.FC = () => {
  const {
    pets,
    selectedPetId,
    setSelectedPetId,
    selectedPet,
    vaccinations,
    setActiveQrPet,
    setPublicPetverseTarget,
    setActiveView,
    toggleMissingStatus,
    addToast,
  } = useApp();

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [missingModalOpen, setMissingModalOpen] = useState(false);
  const [missingLocation, setMissingLocation] = useState('');
  const [missingNotes, setMissingNotes] = useState('');
  const [togglingMissing, setTogglingMissing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const currentPet = selectedPet || pets[0];

  useEffect(() => {
    if (currentPet) {
      const publicUrl = `${window.location.origin}/pet/${currentPet.petverse_id}`;
      QRCode.toDataURL(publicUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
      })
        .then((url) => setQrDataUrl(url))
        .catch((err) => console.error(err));
    }
  }, [currentPet]);

  if (!currentPet) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-500">No pets registered yet. Please add a pet first.</p>
      </div>
    );
  }

  const petVacs = vaccinations.filter((v) => v.pet_id === currentPet.id);
  const rabiesRecord = petVacs.find((v) => v.vaccine_name.toLowerCase().includes('rabies'));
  const rabiesStatus = calculateVaccineStatus(rabiesRecord?.next_due_date);
  const careScore = calculatePetCareScore(currentPet, petVacs);

  const isMissing = currentPet.lost_status === 'missing';

  const handleToggleMissing = async () => {
    try {
      setTogglingMissing(true);
      if (isMissing) {
        await toggleMissingStatus(currentPet.id, 'safe');
      } else {
        await toggleMissingStatus(currentPet.id, 'missing', missingLocation, missingNotes);
        setMissingModalOpen(false);
        setMissingLocation('');
        setMissingNotes('');
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setTogglingMissing(false);
    }
  };

  const handleCopyLink = () => {
    const publicUrl = `${window.location.origin}/pet/${currentPet.petverse_id}`;
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    addToast('success', 'Emergency URL Copied', 'Public URL copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCard = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `Petverse_ID_${currentPet.name}_${currentPet.petverse_id}.png`;
    a.click();
    addToast('success', 'QR Downloaded', 'Collar QR file saved.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header & Pet Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Digital Pet Identity & Collar Tag</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <span>Universal Pet Identity Card</span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${careScore.colorClass}`}>
              Care Score: {careScore.score}/100 • {careScore.level}
            </span>
          </h1>
          <p className="text-xs text-slate-500">
            Official verifiable ledger credentials for {currentPet.name}.
          </p>
        </div>

        {/* Pet selector tabs and Missing Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {(pets || []).map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPetId(p.id)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  p.id === currentPet?.id ? 'bg-white text-emerald-800 shadow-xs font-bold' : 'text-slate-600'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          {/* Missing / Safe Action Button */}
          {isMissing ? (
            <button
              onClick={handleToggleMissing}
              disabled={togglingMissing}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Mark Pet Safe & Reunited</span>
            </button>
          ) : (
            <button
              onClick={() => setMissingModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Report Pet Missing</span>
            </button>
          )}
        </div>
      </div>

      {/* Emergency Missing Banner if pet is reported lost */}
      {isMissing && (
        <div className="p-4 bg-amber-500/15 border-2 border-amber-500 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-900 animate-in fade-in">
          <div className="flex items-start space-x-3">
            <Radio className="w-6 h-6 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-950">
                🚨 EMERGENCY ACTIVE: {currentPet.name.toUpperCase()} IS MARKED MISSING
              </h4>
              <p className="text-xs text-amber-900 mt-0.5">
                The public collar QR profile is broadcasting an emergency alert with immediate citizen sighting reporting.
              </p>
            </div>
          </div>
          <button
            onClick={handleToggleMissing}
            disabled={togglingMissing}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors shrink-0"
          >
            {togglingMissing ? 'Updating...' : 'Cancel Alert / Mark Safe'}
          </button>
        </div>
      )}

      {/* Missing Modal Dialog */}
      {missingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-rose-200 space-y-4 animate-in fade-in">
            <div className="flex items-center space-x-2 text-rose-700 font-bold text-base">
              <AlertTriangle className="w-5 h-5" />
              <h3>Activate Lost Pet Emergency Mode</h3>
            </div>
            <p className="text-xs text-slate-600">
              When activated, anyone scanning {currentPet.name}&apos;s Petverse collar QR tag will immediately see an emergency banner with direct sighting submission forms.
            </p>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Last Seen Location *</label>
                <input
                  type="text"
                  placeholder="e.g. Near Central Park West, 72nd Entrance"
                  value={missingLocation}
                  onChange={(e) => setMissingLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Alert Notes / Collar Details (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Wearing red harness, friendly, shy around loud noises..."
                  value={missingNotes}
                  onChange={(e) => setMissingNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setMissingModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleToggleMissing}
                disabled={togglingMissing}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-xs"
              >
                {togglingMissing ? 'Activating...' : 'Activate Emergency Broadcast'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Identity Presentation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* The Digital Passport Card (col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          <div
            ref={cardRef}
            className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl relative"
          >
            {/* Header Ribbon */}
            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-black text-sm">
                  PV
                </div>
                <div>
                  <h3 className="text-sm font-extrabold tracking-tight">PETVERSE UNIVERSAL PASSPORT</h3>
                  <p className="text-[10px] text-emerald-100">Official Pet Identity & Emergency Ledger</p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-white/20 px-2.5 py-1 rounded-full font-bold">
                {currentPet.petverse_id}
              </span>
            </div>

            {/* Card Content */}
            <div className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-5">
                <img
                  src={currentPet.photo_url}
                  alt={currentPet.name}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-emerald-500 shadow-md shrink-0"
                />
                <div className="flex-1 text-center sm:text-left space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h2 className="text-2xl font-black text-slate-900">{currentPet.name}</h2>
                    <span className="inline-flex items-center self-center sm:self-auto px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                      ID Verified
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-600">
                    {currentPet.breed} • {currentPet.species.toUpperCase()}
                  </p>
                  <p className="text-xs text-slate-500">
                    Age: <strong className="text-slate-800">{currentPet.age_display}</strong> • Sex:{' '}
                    <strong className="text-slate-800 capitalize">{currentPet.sex}</strong>
                  </p>
                  <p className="text-xs text-slate-500">
                    Color: <strong className="text-slate-800">{currentPet.color}</strong> • Weight:{' '}
                    <strong className="text-slate-800">{currentPet.weight_kg} kg</strong>
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    Microchip: {currentPet.microchip_number || 'Not Registered'}
                  </p>
                </div>
              </div>

              {/* Rabies Status Callout */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700">Rabies Immunization Status</span>
                  <span
                    className={`font-extrabold uppercase px-2.5 py-0.5 rounded-full text-[11px] ${
                      rabiesStatus.badgeClass
                    }`}
                  >
                    {rabiesStatus.label}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-600 text-[11px]">
                  <div>
                    Last Given: <strong>{rabiesRecord?.administered_date || 'Enrolled'}</strong>
                  </div>
                  <div>
                    Renewal Due: <strong>{rabiesRecord?.next_due_date || 'Annual'}</strong>
                  </div>
                  <div>
                    Clinic: <strong>{rabiesRecord?.clinic_name || 'Veterinary Network'}</strong>
                  </div>
                  <div className="text-emerald-700 font-semibold">
                    {rabiesRecord?.verification_status === 'vet_verified'
                      ? '✓ Licensed Vet Certified'
                      : rabiesRecord?.verification_status === 'correction_requested'
                      ? '⚠️ Correction Requested'
                      : 'Owner Logged (Pending Vet Review)'}
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 italic pt-1 border-t border-slate-200/60">
                  {MEDICAL_SAFETY_DISCLAIMERS.GENERAL}
                </p>
              </div>

              {/* Clinical alert */}
              {currentPet.medical_alert_notes && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs">
                  <span className="font-bold text-amber-900 block mb-0.5">Special Care / Allergy Notes:</span>
                  <p className="text-amber-800">{currentPet.medical_alert_notes}</p>
                </div>
              )}

              {/* Owner & Emergency Contact */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Owner</span>
                  <span className="font-bold text-slate-900">{currentPet.owner_name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Emergency Phone</span>
                  <span className="font-bold font-mono text-emerald-700">{currentPet.emergency_contact_phone}</span>
                </div>
              </div>
            </div>

            {/* Privacy Footer */}
            <div className="bg-slate-50 px-6 py-2.5 border-t border-slate-100 text-center text-[11px] text-slate-500 flex items-center justify-center space-x-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>Zero-Leak Privacy Protocol: Public scans only show verified safety & emergency data.</span>
            </div>
          </div>

          {/* Quick Actions Under Card */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => {
                setPublicPetverseTarget(currentPet.petverse_id);
                setActiveView('public-emergency-view');
              }}
              className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 shadow-xs"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Simulate QR Scan (Public Profile)</span>
            </button>
            <button
              onClick={handleDownloadCard}
              className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span>Download QR</span>
            </button>
            <button
              onClick={() => window.print()}
              className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Print Collar Tag</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
              <span>{copied ? 'Copied' : 'Share Link'}</span>
            </button>
          </div>
        </div>

        {/* QR Code Deep View & Collar Tag Specs (col-span-5) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs text-center space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Scannable Emergency QR Tag
              </h3>
              <p className="text-xs text-slate-500">
                Attach to collar or keep in digital wallet. Scannable by any smartphone camera.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 inline-block">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR for ${currentPet.name}`}
                  className="w-56 h-56 mx-auto bg-white p-2 rounded-xl shadow-xs"
                />
              ) : (
                <div className="w-56 h-56 flex items-center justify-center text-slate-400 text-xs">
                  Generating QR...
                </div>
              )}
            </div>

            <div className="text-xs space-y-1">
              <span className="text-slate-400 block uppercase font-bold text-[10px]">Universal Pointer Link:</span>
              <p className="font-mono text-emerald-700 font-bold break-all">
                {window.location.origin}/pet/{currentPet.petverse_id}
              </p>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-left text-emerald-900 leading-relaxed">
              <strong>Emergency First Responders & Citizens:</strong> Scanning this QR displays verified Rabies
              records, clinical emergency contact buttons, and bite reporting forms without revealing home address.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
