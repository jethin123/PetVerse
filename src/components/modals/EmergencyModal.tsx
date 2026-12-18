import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  AlertTriangle,
  X,
  Phone,
  ShieldAlert,
  Hospital,
  Activity,
  Search,
  CheckCircle2,
  FileText,
  Clock,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { calculateVaccineStatus, MEDICAL_SAFETY_DISCLAIMERS } from '../../utils/healthCalculations';

export const EmergencyModal: React.FC = () => {
  const {
    emergencyModalOpen,
    setEmergencyModalOpen,
    pets,
    vaccinations,
    submitIncidentReport,
    setPublicPetverseTarget,
    setActiveView,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'bite_protocol' | 'report_incident' | 'id_lookup'>('bite_protocol');
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [searchError, setSearchError] = useState('');

  // Incident Form state
  const [formData, setFormData] = useState({
    petverse_id: '',
    reporter_name: '',
    reporter_phone: '',
    incident_type: 'bite',
    severity: 'moderate' as 'mild' | 'moderate' | 'severe',
    person_involved: 'Self',
    location: '',
    description: '',
    medical_attention_sought: true,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedCase, setSubmittedCase] = useState<{ incident: any; safety_advisory: string } | null>(null);

  if (!emergencyModalOpen) return null;

  const handleSearchPet = () => {
    setSearchError('');
    setSearchResult(null);
    const cleanId = searchId.trim().toUpperCase();
    if (!cleanId) return;

    const foundPet = pets.find(
      (p) => p.petverse_id.toUpperCase() === cleanId || p.name.toUpperCase() === cleanId
    );

    if (foundPet) {
      const petVacs = vaccinations.filter((v) => v.pet_id === foundPet.id);
      const rabies = petVacs.find((v) => v.vaccine_name.toLowerCase().includes('rabies'));
      setSearchResult({
        pet: foundPet,
        rabies,
        rabiesStatus: calculateVaccineStatus(rabies?.next_due_date),
      });
    } else {
      setSearchError('No pet matching this Petverse ID found in local registry. You can still report an incident.');
    }
  };

  const handleIncidentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.location || !formData.reporter_name) {
      addToast('warning', 'Missing Fields', 'Please provide location and contact name.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await submitIncidentReport(formData);
      setSubmittedCase(res);
      addToast('success', 'Incident Registered', `Case ID: ${res.incident.case_id || res.incident.id}`);
      setFormData({
        petverse_id: '',
        reporter_name: '',
        reporter_phone: '',
        incident_type: 'bite',
        severity: 'moderate',
        person_involved: 'Self',
        location: '',
        description: '',
        medical_attention_sought: true,
      });
    } catch (err: any) {
      addToast('error', 'Report Failed', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-rose-200 overflow-hidden my-6 max-h-[90vh] flex flex-col">
        {/* Urgent Header */}
        <div className="bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 px-6 py-4 text-white shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-white/20 text-white animate-pulse">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="bg-white text-rose-700 text-[10px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider">
                    PRIORITY RESPONSE
                  </span>
                  <h3 className="text-lg font-extrabold tracking-tight">PETVERSE EMERGENCY DISPATCH</h3>
                </div>
                <p className="text-xs text-rose-100">Bite & Scratch Protocols • Immediate Triage • Incident Logging</p>
              </div>
            </div>
            <button
              onClick={() => setEmergencyModalOpen(false)}
              className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 mt-4 p-1 bg-black/20 rounded-xl">
            <button
              onClick={() => setActiveTab('bite_protocol')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'bite_protocol' ? 'bg-white text-rose-700 shadow-xs' : 'text-white/80 hover:text-white'
              }`}
            >
              Medical & Safety Protocol
            </button>
            <button
              onClick={() => setActiveTab('report_incident')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'report_incident' ? 'bg-white text-rose-700 shadow-xs' : 'text-white/80 hover:text-white'
              }`}
            >
              Report Bite / Incident
            </button>
            <button
              onClick={() => setActiveTab('id_lookup')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'id_lookup' ? 'bg-white text-rose-700 shadow-xs' : 'text-white/80 hover:text-white'
              }`}
            >
              Instant Petverse ID Lookup
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* TAB 1: BITE PROTOCOL */}
          {activeTab === 'bite_protocol' && (
            <div className="space-y-4">
              {/* Mandatory Medical Safety Disclaimer */}
              <div className="p-4 rounded-xl bg-rose-50 border-2 border-rose-200">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-rose-900 uppercase tracking-wide">
                      Critical Medical Advisory
                    </h4>
                    <p className="text-xs font-bold text-rose-900 mt-1 leading-relaxed">
                      Vaccination helps reduce preventable rabies risk, but does not guarantee zero risk. Any bite or scratch should be assessed promptly by an appropriate healthcare professional.
                    </p>
                    <p className="text-xs text-rose-700 mt-1">
                      Petverse helps pet owners keep vaccinations and health records up to date and provides verified
                      health information during emergencies. Animal encounters always require professional clinical evaluation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Immediate 4-Step Action Plan */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                  Immediate On-Site Action Steps:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-start space-x-2.5">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center shrink-0 text-xs">
                      1
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Immediate Wound Irrigation</strong>
                      <span className="text-slate-600">
                        Wash wound vigorously with mild soap and running water for at least 15 minutes.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-start space-x-2.5">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center shrink-0 text-xs">
                      2
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Scan Petverse Collar QR</strong>
                      <span className="text-slate-600">
                        Scan the pet’s QR code to verify identity, Rabies vaccination status, and owner contact.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-start space-x-2.5">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center shrink-0 text-xs">
                      3
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Prompt Medical Care</strong>
                      <span className="text-slate-600">
                        Visit nearest Urgent Care or Emergency Room for evaluation, antibiotics, and tetanus check.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-start space-x-2.5">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center shrink-0 text-xs">
                      4
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Record Incident in Petverse</strong>
                      <span className="text-slate-600">
                        Submit a timestamped report so attending vets and safety officers can track the animal.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Hotline Directory */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Emergency Support Contacts:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <a
                    href="tel:911"
                    className="flex items-center justify-between p-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 font-medium transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-rose-600" />
                      <span>General Medical Emergency</span>
                    </div>
                    <span className="font-bold font-mono">911</span>
                  </a>

                  <a
                    href="tel:18884264435"
                    className="flex items-center justify-between p-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-medium transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Hospital className="w-4 h-4 text-amber-600" />
                      <span>24/7 Pet Trauma Hotline</span>
                    </div>
                    <span className="font-bold font-mono">+1 (888) 426-4435</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  onClick={() => setActiveTab('report_incident')}
                  className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-xs"
                >
                  Proceed to Report Incident Form →
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: REPORT INCIDENT */}
          {activeTab === 'report_incident' && (
            submittedCase ? (
              <div className="space-y-4 text-xs animate-in fade-in">
                <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl space-y-3">
                  <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Official Incident Case Registered</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-emerald-200 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Case Reference ID:</span>
                      <span className="font-mono font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {submittedCase.incident.case_id || submittedCase.incident.id}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Pet Identity:</span>
                      <span className="font-semibold text-slate-800">{submittedCase.incident.pet_name} ({submittedCase.incident.petverse_id})</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Rabies Status at Filing:</span>
                      <span className="font-bold uppercase text-emerald-700">
                        {submittedCase.incident.rabies_status?.replace('_', ' ')} • {submittedCase.incident.rabies_verified ? '✓ Vet Verified' : 'Unverified'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Severity & Triage:</span>
                      <span className="capitalize font-semibold text-rose-700">{submittedCase.incident.severity} • {submittedCase.incident.incident_type}</span>
                    </div>
                  </div>
                </div>

                {/* Mandated Safety Advisory */}
                <div className="p-4 bg-rose-50 border border-rose-300 rounded-2xl space-y-2">
                  <div className="flex items-center space-x-2 text-rose-800 font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>Emergency Health Action Guidance</span>
                  </div>
                  <p className="text-rose-900 font-bold leading-relaxed">
                    Vaccination helps reduce preventable rabies risk, but does not guarantee zero risk. Any bite or scratch should be assessed promptly by an appropriate healthcare professional.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {submittedCase.safety_advisory}
                  </p>
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    onClick={() => setSubmittedCase(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold"
                  >
                    File Another Report
                  </button>
                  <button
                    onClick={() => {
                      setSubmittedCase(null);
                      setEmergencyModalOpen(false);
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold"
                  >
                    Close Dispatch Desk
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleIncidentSubmit} className="space-y-4">
              <div className="text-xs text-slate-600 bg-amber-50 p-3 rounded-xl border border-amber-200">
                ⚠️ All reports are reviewed by registered veterinarians and municipal safety personnel. Provide accurate
                location and pet identity details.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Petverse ID (if known)</label>
                  <input
                    type="text"
                    placeholder="e.g. PV-DOG-8F42A1"
                    value={formData.petverse_id}
                    onChange={(e) => setFormData({ ...formData, petverse_id: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Incident Type</label>
                  <select
                    value={formData.incident_type}
                    onChange={(e) => setFormData({ ...formData, incident_type: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                  >
                    <option value="bite">Bite (Puncture / Skin Broken)</option>
                    <option value="scratch">Scratch / Surface Abrasion</option>
                    <option value="suspected_exposure">Suspected Rabies Exposure / Stray Encounter</option>
                    <option value="other">Other Pet Behavioral Incident</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Severity Level</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                  >
                    <option value="mild">Mild (Superficial abrasion / unbroken skin)</option>
                    <option value="moderate">Moderate (Skin puncture / controlled bleeding)</option>
                    <option value="severe">Severe (Deep tissue / multiple lacerations / urgent)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Person / Subject Involved</label>
                  <select
                    value={formData.person_involved}
                    onChange={(e) => setFormData({ ...formData, person_involved: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                  >
                    <option value="Self">Self (Reporter)</option>
                    <option value="Child / Dependent">Child / Dependent</option>
                    <option value="Other Adult">Other Adult / Bystander</option>
                    <option value="Another Pet / Animal">Another Pet / Animal</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Reporter / Injured Person Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.reporter_name}
                    onChange={(e) => setFormData({ ...formData, reporter_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.reporter_phone}
                    onChange={(e) => setFormData({ ...formData, reporter_phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">Incident Location *</label>
                  <input
                    type="text"
                    required
                    placeholder="Park name, intersection, or physical area"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">Description of Incident</label>
                  <textarea
                    rows={3}
                    placeholder="Circumstances, pet behavior, provoked/unprovoked, wound severity..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.medical_attention_sought}
                      onChange={(e) => setFormData({ ...formData, medical_attention_sought: e.target.checked })}
                      className="w-4 h-4 text-rose-600 rounded-sm focus:ring-rose-500"
                    />
                    <span>Medical attention sought / planned immediately with a physician or clinic</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('bite_protocol')}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-xs disabled:opacity-50"
                >
                  {submitting ? 'Submitting Report...' : 'Submit Incident Report'}
                </button>
              </div>
            </form>
            )
          )}

          {/* TAB 3: ID LOOKUP */}
          {activeTab === 'id_lookup' && (
            <div className="space-y-4 text-xs">
              <p className="text-slate-600">
                Enter the Petverse ID stamped on the collar tag or found on the digital pass to query verified rabies status.
              </p>

              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Enter Petverse ID (e.g. PV-DOG-8F42A1)"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearchPet()}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 uppercase font-mono"
                />
                <button
                  onClick={handleSearchPet}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold flex items-center space-x-1.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Verify</span>
                </button>
              </div>

              {searchError && (
                <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl">
                  {searchError}
                </div>
              )}

              {searchResult && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={searchResult.pet.photo_url}
                      alt={searchResult.pet.name}
                      className="w-14 h-14 rounded-xl object-cover border-2 border-emerald-500"
                    />
                    <div>
                      <h5 className="text-sm font-bold text-slate-900">{searchResult.pet.name}</h5>
                      <p className="font-mono text-xs text-emerald-700 font-semibold">{searchResult.pet.petverse_id}</p>
                      <p className="text-slate-500">
                        {searchResult.pet.breed} • {searchResult.pet.species} • Owner: {searchResult.pet.owner_name}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-700">Rabies Immunization Status:</span>
                      <span
                        className={`font-bold uppercase px-2 py-0.5 rounded text-[11px] ${
                          searchResult.rabiesStatus.badgeClass
                        }`}
                      >
                        {searchResult.rabiesStatus.label}
                      </span>
                    </div>
                    {searchResult.rabies ? (
                      <>
                        <div className="text-slate-600">
                          Administered: <strong>{searchResult.rabies.administered_date}</strong> | Renewal Due:{' '}
                          <strong>{searchResult.rabies.next_due_date}</strong>
                        </div>
                        <div className="text-slate-600">
                          Clinic: {searchResult.rabies.clinic_name} •{' '}
                          {searchResult.rabies.verification_status === 'vet_verified'
                            ? '✓ Verified by Licensed Veterinarian'
                            : 'Owner Added (Pending Verification)'}
                        </div>
                      </>
                    ) : (
                      <p className="text-amber-700 font-medium">No rabies vaccination found on digital ledger.</p>
                    )}
                    <p className="text-[10px] text-slate-500 italic pt-1 border-t border-slate-100">
                      {MEDICAL_SAFETY_DISCLAIMERS.GENERAL}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <button
                      onClick={() => {
                        setPublicPetverseTarget(searchResult.pet.petverse_id);
                        setActiveView('public-emergency-view');
                        setEmergencyModalOpen(false);
                      }}
                      className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center space-x-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>View Full Public Emergency Profile</span>
                    </button>
                    <button
                      onClick={() => {
                        setFormData({ ...formData, petverse_id: searchResult.pet.petverse_id });
                        setActiveTab('report_incident');
                      }}
                      className="px-3 py-1.5 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700"
                    >
                      File Report on this Pet
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
