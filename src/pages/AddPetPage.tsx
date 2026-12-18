import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PawPrint, ShieldCheck, ArrowRight, Camera, Sparkles, ArrowLeft } from 'lucide-react';

const PHOTO_PRESETS = [
  { label: 'Golden Retriever', url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop&q=80' },
  { label: 'French Bulldog', url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80' },
  { label: 'German Shepherd', url: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&auto=format&fit=crop&q=80' },
  { label: 'Tabby Cat', url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80' },
  { label: 'Fluffy White Cat', url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&auto=format&fit=crop&q=80' },
  { label: 'Beagle', url: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=600&auto=format&fit=crop&q=80' },
];

export const AddPetPage: React.FC = () => {
  const { createNewPet, setActiveView, setActiveQrPet, currentUser } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    age_years: 2,
    age_months: 0,
    sex: 'male',
    color: '',
    weight_kg: 10,
    microchip_number: '',
    photo_url: PHOTO_PRESETS[0].url,
    initial_rabies_date: new Date().toISOString().split('T')[0],
    medical_alert_notes: '',
    emergency_contact_name: currentUser?.name || 'Pet Owner',
    emergency_contact_phone: currentUser?.phone || '+1 (555) 234-5678',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.breed) return;

    try {
      setIsSubmitting(true);
      const created = await createNewPet(formData);
      setActiveQrPet(created);
      setActiveView('pet-identity');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setActiveView('dashboard')}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Register New Pet</h1>
          <p className="text-xs text-slate-500">
            Generate a permanent Petverse ID, digital health passport, and emergency QR collar tag.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-8">
        {/* Section 1: Basic Pet Identity */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <PawPrint className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">1. Pet Profile & Identity</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Pet Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Oliver"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Species *</label>
              <select
                value={formData.species}
                onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              >
                <option value="dog">Dog (Canine)</option>
                <option value="cat">Cat (Feline)</option>
                <option value="bird">Bird</option>
                <option value="rabbit">Rabbit</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Breed *</label>
              <input
                type="text"
                required
                placeholder="e.g. Golden Retriever, Siamese..."
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Age (Years & Months)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={formData.age_years}
                  onChange={(e) => setFormData({ ...formData, age_years: parseInt(e.target.value) || 0 })}
                  className="w-1/2 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Yrs"
                />
                <input
                  type="number"
                  min="0"
                  max="11"
                  value={formData.age_months}
                  onChange={(e) => setFormData({ ...formData, age_months: parseInt(e.target.value) || 0 })}
                  className="w-1/2 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Mos"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Sex</label>
              <select
                value={formData.sex}
                onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Color / Markings</label>
              <input
                type="text"
                placeholder="e.g. Golden, Tricolor..."
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={formData.weight_kg}
                onChange={(e) => setFormData({ ...formData, weight_kg: parseFloat(e.target.value) || 0 })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Microchip Number (Optional)</label>
              <input
                type="text"
                placeholder="15-digit ISO microchip code (e.g. 985141005520194)"
                value={formData.microchip_number}
                onChange={(e) => setFormData({ ...formData, microchip_number: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Photo Selection */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Pet Avatar / Photo
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {PHOTO_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setFormData({ ...formData, photo_url: preset.url })}
                className={`relative rounded-xl overflow-hidden border-2 aspect-square transition-all ${
                  formData.photo_url === preset.url ? 'border-emerald-600 ring-2 ring-emerald-500/20' : 'border-slate-200'
                }`}
              >
                <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                {formData.photo_url === preset.url && (
                  <div className="absolute inset-0 bg-emerald-600/30 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
          <input
            type="url"
            placeholder="Or paste custom image URL..."
            value={formData.photo_url}
            onChange={(e) => setFormData({ ...formData, photo_url: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Section 3: Initial Rabies & Preventive Health */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              2. Rabies Immunization Record
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Latest Rabies Vaccine Date (or Leave Today)
              </label>
              <input
                type="date"
                value={formData.initial_rabies_date}
                onChange={(e) => setFormData({ ...formData, initial_rabies_date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                An official 1-year Rabies certificate will be automatically seeded in your pet's health passport.
              </p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Known Allergies & Clinical Alerts
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Chicken allergy, sensitive skin, hip stiffness..."
                value={formData.medical_alert_notes}
                onChange={(e) => setFormData({ ...formData, medical_alert_notes: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Emergency Contacts */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              3. Emergency Profile & Public Contact
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Emergency Contact Person</label>
              <input
                type="text"
                value={formData.emergency_contact_name}
                onChange={(e) => setFormData({ ...formData, emergency_contact_name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Emergency Phone Number</label>
              <input
                type="tel"
                value={formData.emergency_contact_phone}
                onChange={(e) => setFormData({ ...formData, emergency_contact_phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 flex justify-end space-x-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveView('dashboard')}
            className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md shadow-emerald-600/25 flex items-center space-x-2 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Registering Pet...' : 'Register Pet & Issue Petverse ID'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
