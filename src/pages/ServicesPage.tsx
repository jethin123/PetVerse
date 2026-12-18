import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProviderType } from '../types';
import {
  Truck,
  Scissors,
  Home,
  Star,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  Plus,
  ArrowRight,
  X,
  CheckCircle2,
} from 'lucide-react';

interface ServicesPageProps {
  initialType?: ProviderType | 'all' | string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ initialType }) => {
  const { providers, pets, selectedPet, createServiceBooking, bookings, currentUser, addToast } = useApp();
  const [activeType, setActiveType] = useState<string>(initialType || 'all');
  const [bookingModalProvider, setBookingModalProvider] = useState<any | null>(null);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    pet_id: selectedPet?.id || pets[0]?.id || '',
    service_name: 'Pet Taxi Express',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '10:30 AM',
    pickup_address: '742 Evergreen Terrace, Apt 4B',
    dropoff_address: 'Metro Pet Wellness Hospital, 100 Health Blvd',
    price: 45,
    notes: 'Max travels in a secure back-seat harness. Please text on arrival.',
  });

  const filteredProviders = providers.filter((p) => {
    if (activeType === 'all') return true;
    if (activeType === 'taxi') return p.provider_type === 'pet_taxi';
    return p.provider_type === activeType;
  });

  const handleOpenBooking = (provider: any) => {
    setBookingModalProvider(provider);
    let defaultService = provider.services?.[0]?.name || 'Pet Care Booking';
    let defaultPrice = provider.services?.[0]?.price || 50;

    if (provider.provider_type === 'pet_taxi') {
      defaultService = 'Vet Clinic Shuttling & Pet Taxi';
      defaultPrice = 45;
    } else if (provider.provider_type === 'grooming') {
      defaultService = 'Deluxe Spa Bath & De-shedding';
      defaultPrice = 75;
    } else if (provider.provider_type === 'boarding') {
      defaultService = 'Overnight Suite Boarding';
      defaultPrice = 65;
    }

    setBookingForm((prev) => ({
      ...prev,
      service_name: defaultService,
      price: defaultPrice,
    }));
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingModalProvider) return;

    const pet = pets.find((p) => p.id === bookingForm.pet_id) || pets[0];

    await createServiceBooking({
      provider_id: bookingModalProvider.id,
      provider_name: bookingModalProvider.business_name,
      owner_id: currentUser?.id || 'owner_1',
      owner_name: currentUser?.name || 'Pet Owner',
      pet_id: pet.id,
      pet_name: pet.name,
      service_type: bookingModalProvider.provider_type || 'service',
      service_name: bookingForm.service_name,
      date: bookingForm.date,
      time: bookingForm.time,
      pickup_address: bookingForm.pickup_address,
      dropoff_address: bookingForm.dropoff_address,
      status: 'confirmed',
      price: bookingForm.price,
      notes: bookingForm.notes,
    });

    setBookingModalProvider(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-2">
        <span className="bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
          PETVERSE VERIFIED SERVICES
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Pet Care Services & Transit Network
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
          Book verified pet taxi rides, professional hygienic grooming, and safe resort boarding — all integrated with
          your pet’s digital health passport.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 text-xs font-bold">
        {[
          { id: 'all', label: 'All Services' },
          { id: 'taxi', label: 'Pet Taxi & Transit', icon: Truck },
          { id: 'grooming', label: 'Grooming & Spa', icon: Scissors },
          { id: 'boarding', label: 'Boarding & Daycare', icon: Home },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveType(tab.id)}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl transition-all ${
                activeType === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Providers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProviders.map((provider) => (
          <div
            key={provider.id}
            className="rounded-3xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between hover:border-emerald-500 transition-all group"
          >
            <div>
              <div className="relative h-44 bg-slate-100 overflow-hidden">
                <img
                  src={provider.photo_url}
                  alt={provider.business_name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-full text-xs font-bold text-slate-900 flex items-center gap-1 shadow-xs">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{provider.rating}</span>
                </div>
                {provider.verified && (
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Provider
                  </div>
                )}
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {provider.business_name}
                  </h3>
                  <div className="flex items-center space-x-1 text-xs text-slate-500 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{provider.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                    {(provider.provider_type || 'General Service').replace('_', ' ')}
                  </span>
                  {provider.verification_status === 'verified' && (
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                      Verified
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                  <div className="font-semibold text-slate-800 text-[11px] uppercase tracking-wider">
                    Service Specialties:
                  </div>
                  {(provider.services || []).slice(0, 3).map((s, idx) => (
                    <div key={idx} className="flex justify-between text-slate-600">
                      <span>{s.name}</span>
                      <strong className="text-slate-900">${s.price}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => handleOpenBooking(provider)}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {bookingModalProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Book {bookingModalProvider.business_name}</h3>
                <p className="text-xs text-slate-500">Linked directly to your pet's digital health record.</p>
              </div>
              <button onClick={() => setBookingModalProvider(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Pet *</label>
                <select
                  value={bookingForm.pet_id}
                  onChange={(e) => setBookingForm({ ...bookingForm, pet_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-bold"
                >
                  {(pets || []).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.species} • {p.breed})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Service Type *</label>
                <input
                  type="text"
                  required
                  value={bookingForm.service_name}
                  onChange={(e) => setBookingForm({ ...bookingForm, service_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Time</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.time}
                    onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              {bookingModalProvider.provider_type === 'pet_taxi' && (
                <>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Pickup Address</label>
                    <input
                      type="text"
                      value={bookingForm.pickup_address}
                      onChange={(e) => setBookingForm({ ...bookingForm, pickup_address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Dropoff Destination</label>
                    <input
                      type="text"
                      value={bookingForm.dropoff_address}
                      onChange={(e) => setBookingForm({ ...bookingForm, dropoff_address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Special Pet Handling Instructions</label>
                <textarea
                  rows={2}
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex justify-between items-center">
                <span className="font-semibold text-emerald-900">Total Booking Estimate:</span>
                <span className="text-lg font-black text-emerald-700">${bookingForm.price}.00</span>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setBookingModalProvider(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold shadow-xs hover:bg-emerald-700"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
