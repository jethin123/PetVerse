import React from 'react';
import { useApp } from '../context/AppContext';
import { Truck, Calendar, Clock, CheckCircle2, User, Phone, MapPin, XCircle } from 'lucide-react';

export const ServiceProviderDashboard: React.FC = () => {
  const { currentUser, bookings, updateBookingStatus, providers } = useApp();

  const providerProfile =
    providers.find((p) => p.provider_type === 'pet_taxi') ||
    providers[0] || {
      id: 'prov_fallback',
      user_id: currentUser?.id || 'prov_fallback_user',
      business_name: 'Petverse SafeRide Transit & Care',
      provider_type: 'pet_taxi',
      rating: 4.9,
      location: 'Metro Area (Radius 25 miles)',
      services: [],
    };

  const serviceNames =
    providerProfile.services && providerProfile.services.length > 0
      ? providerProfile.services.map((s) => s.name).join(' • ')
      : (providerProfile.provider_type || 'PET SERVICES').replace('_', ' ').toUpperCase();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Provider Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-300">
              <Truck className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-indigo-500/30 text-indigo-200 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  VERIFIED SERVICE PROVIDER
                </span>
                <span className="text-xs text-emerald-400 font-semibold">★ {providerProfile.rating || 4.9} Rating</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                {providerProfile.business_name}
              </h1>
              <p className="text-xs text-indigo-200/80">
                {serviceNames} • {providerProfile.location || 'Metro Area'}
              </p>
            </div>
          </div>

          <div className="bg-white/10 px-4 py-2 rounded-2xl text-center self-start sm:self-auto">
            <span className="text-xl font-black text-white block">{(bookings || []).length}</span>
            <span className="text-[10px] text-indigo-200 uppercase font-semibold">Total Bookings</span>
          </div>
        </div>
      </div>

      {/* Bookings Queue */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
          Client Bookings & Transit Dispatches
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(bookings || []).map((booking) => (
            <div
              key={booking.id}
              className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">{booking.service_name}</h3>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Pet: <strong className="text-slate-800">{booking.pet_name}</strong> • Client: {booking.owner_name}
                  </p>
                </div>
                <span
                  className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                    booking.status === 'confirmed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : booking.status === 'completed'
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1 text-slate-600">
                <div className="flex justify-between">
                  <span>Scheduled Date & Time:</span>
                  <strong className="text-slate-900">
                    {booking.date} at {booking.time}
                  </strong>
                </div>
                {booking.pickup_address && (
                  <div className="flex justify-between">
                    <span>Pickup Address:</span>
                    <span className="text-slate-800 truncate max-w-[200px]">{booking.pickup_address}</span>
                  </div>
                )}
                {booking.dropoff_address && (
                  <div className="flex justify-between">
                    <span>Destination:</span>
                    <span className="text-slate-800 truncate max-w-[200px]">{booking.dropoff_address}</span>
                  </div>
                )}
                <div className="flex justify-between pt-1 border-t border-slate-200/60 font-semibold text-slate-900">
                  <span>Fare / Fee:</span>
                  <span className="text-emerald-700 font-bold">${booking.price}</span>
                </div>
              </div>

              {booking.notes && (
                <p className="text-[11px] text-slate-500 italic bg-white px-1">Special Instructions: "{booking.notes}"</p>
              )}

              {/* Status Updater */}
              <div className="pt-2 flex justify-end space-x-2 border-t border-slate-100">
                {booking.status === 'pending' && (
                  <button
                    onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                  >
                    Accept & Confirm
                  </button>
                )}
                {booking.status === 'confirmed' && (
                  <button
                    onClick={() => updateBookingStatus(booking.id, 'completed')}
                    className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
                  >
                    Mark Service Completed ✓
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
