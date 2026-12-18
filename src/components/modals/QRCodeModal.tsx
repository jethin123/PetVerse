import React, { useEffect, useState, useRef } from 'react';
import QRCode from 'qrcode';
import { useApp } from '../../context/AppContext';
import { X, Download, ExternalLink, ShieldCheck, Copy, Check, Printer, AlertTriangle } from 'lucide-react';
import { calculateVaccineStatus, MEDICAL_SAFETY_DISCLAIMERS } from '../../utils/healthCalculations';

export const QRCodeModal: React.FC = () => {
  const { activeQrPet, setActiveQrPet, setPublicPetverseTarget, setActiveView, vaccinations, addToast } = useApp();
  const [qrUrl, setQrUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeQrPet) {
      const publicUrl = `${window.location.origin}/pet/${activeQrPet.petverse_id}`;
      QRCode.toDataURL(publicUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
      })
        .then((url) => setQrUrl(url))
        .catch((err) => console.error('QR generation failed:', err));
    }
  }, [activeQrPet]);

  if (!activeQrPet) return null;

  const rabiesRecord = vaccinations.find(
    (v) => v.pet_id === activeQrPet.id && v.vaccine_name.toLowerCase().includes('rabies')
  );
  const computedRabiesStatus = calculateVaccineStatus(rabiesRecord?.next_due_date);

  const handleCopyLink = () => {
    const publicUrl = `${window.location.origin}/pet/${activeQrPet.petverse_id}`;
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    addToast('success', 'Link Copied', 'Public Emergency URL copied to clipboard.');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenEmergencyProfile = () => {
    setPublicPetverseTarget(activeQrPet.petverse_id);
    setActiveView('public-emergency-view');
    setActiveQrPet(null);
  };

  const handleDownload = () => {
    if (!qrUrl) return;
    const a = document.createElement('a');
    a.href = qrUrl;
    a.download = `${activeQrPet.name}_${activeQrPet.petverse_id}_Petverse_QR.png`;
    a.click();
    addToast('success', 'QR Downloaded', 'Petverse QR saved to your device.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="qr-modal-card"
        ref={cardRef}
        className="relative w-full max-w-md overflow-hidden bg-white rounded-2xl shadow-2xl border border-slate-200"
      >
        {/* Header pattern */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 px-6 py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-bold text-sm">
                PV
              </div>
              <div>
                <h3 className="text-base font-bold tracking-tight">PETVERSE DIGITAL IDENTITY</h3>
                <p className="text-xs text-emerald-100">Every Pet. One Identity. Better Care.</p>
              </div>
            </div>
            <button
              onClick={() => setActiveQrPet(null)}
              className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-5">
          {/* Pet Banner */}
          <div className="flex items-center space-x-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <img
              src={activeQrPet.photo_url}
              alt={activeQrPet.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-emerald-500 shadow-xs"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h4 className="text-lg font-bold text-slate-900 truncate">{activeQrPet.name}</h4>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  ID Verified
                </span>
              </div>
              <p className="text-xs font-mono font-bold text-emerald-700 mt-0.5">{activeQrPet.petverse_id}</p>
              <p className="text-xs text-slate-500 truncate">
                {activeQrPet.breed} • {activeQrPet.age_display} • {activeQrPet.sex}
              </p>
            </div>
          </div>

          {/* QR Code Container */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-50/80 rounded-2xl border-2 border-dashed border-slate-200">
            {qrUrl ? (
              <img
                src={qrUrl}
                alt={`Petverse QR for ${activeQrPet.name}`}
                className="w-56 h-56 rounded-lg shadow-xs bg-white p-2"
              />
            ) : (
              <div className="w-56 h-56 flex items-center justify-center text-slate-400 text-sm">
                Generating Secure QR...
              </div>
            )}
            <p className="mt-2 text-xs font-medium text-slate-600 text-center">
              Scan with any mobile camera to view emergency & vaccination profile
            </p>
          </div>

          {/* Rabies Status Alert */}
          <div className="rounded-xl p-3 bg-emerald-50 border border-emerald-200 flex items-start space-x-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="font-semibold text-emerald-900 flex items-center gap-1.5 flex-wrap">
                <span>Rabies Immunization:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${computedRabiesStatus.badgeClass}`}>
                  {computedRabiesStatus.label}
                </span>
                {rabiesRecord?.verification_status === 'vet_verified' && (
                  <span className="bg-emerald-600 text-white px-1.5 py-0.5 rounded text-[10px] font-medium">
                    ✓ Vet Verified
                  </span>
                )}
              </div>
              <p className="text-emerald-800/90 mt-1">
                {computedRabiesStatus.description}
              </p>
              <p className="text-[10px] text-slate-500 mt-1 italic">
                {MEDICAL_SAFETY_DISCLAIMERS.GENERAL}
              </p>
            </div>
          </div>

          {/* Safe Privacy Disclaimer */}
          <p className="text-[11px] text-slate-600 leading-tight text-center">
            🔒 Privacy Shield Active: Owner street address and private clinical notes are redacted on public scans.
          </p>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={handleOpenEmergencyProfile}
              className="col-span-2 flex items-center justify-center space-x-2 w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs shadow-xs transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Simulate QR Scan / Open Public Profile</span>
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center justify-center space-x-1.5 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-medium text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              <span>Download QR</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="flex items-center justify-center space-x-1.5 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-medium text-xs transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
              <span>{copied ? 'Copied' : 'Copy URL'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
