import {
  UserProfile,
  Pet,
  VaccinationRecord,
  VetRecord,
  Medication,
  IncidentReport,
  LostPetReport,
  ServiceProvider,
  Veterinarian,
  Booking,
  Product,
  NotificationItem,
  AdminStats,
  HealthRiskCheckResult,
} from '../types';

export const getAuthToken = () => (typeof window !== 'undefined' ? localStorage.getItem('petverse_auth_token') || '' : '');
export const setAuthToken = (token: string | null) => {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem('petverse_auth_token', token);
  else localStorage.removeItem('petverse_auth_token');
};

export const getAuthUserId = () => (typeof window !== 'undefined' ? localStorage.getItem('petverse_user_id') || '' : '');
export const setAuthUserId = (id: string | null) => {
  if (typeof window === 'undefined') return;
  if (id) localStorage.setItem('petverse_user_id', id);
  else localStorage.removeItem('petverse_user_id');
};

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('petverse_auth_token') : null;
  const currentUserId = typeof window !== 'undefined' ? localStorage.getItem('petverse_user_id') : null;

  const customHeaders = (options?.headers || {}) as Record<string, string>;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(currentUserId ? { 'x-user-id': currentUserId } : {}),
    ...customHeaders,
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let errMsg = `Request failed: ${res.status}`;
    try {
      const err = await res.json();
      if (err.error) errMsg = err.error;
    } catch {}
    throw new Error(errMsg);
  }

  return res.json();
}

export const api = {
  // Auth
  getMe: () => request<{ user: UserProfile }>('/api/auth/me'),
  getUsers: () => request<UserProfile[]>('/api/auth/users'),
  login: (email: string, role?: string) => request<{ user: UserProfile; token: string }>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, role }) }),
  signup: (payload: any) => request<{ user: UserProfile; token: string }>('/api/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  switchAccount: (userId: string) => request<{ user: UserProfile; token: string }>('/api/auth/switch-account', { method: 'POST', body: JSON.stringify({ user_id: userId }) }),
  switchDemoRole: (role: string) => request<{ user: UserProfile; token: string }>('/api/auth/switch-demo', { method: 'POST', body: JSON.stringify({ role }) }),

  // Pets
  getPets: (ownerId?: string) => request<Pet[]>(ownerId ? `/api/pets?owner_id=${ownerId}` : '/api/pets'),
  getPet: (id: string) => request<Pet>(`/api/pets/${id}`),
  createPet: (data: Partial<Pet> & { initial_rabies_date?: string }) => request<Pet>('/api/pets', { method: 'POST', body: JSON.stringify(data) }),
  updatePet: (id: string, data: Partial<Pet>) => request<Pet>(`/api/pets/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deletePet: (id: string) => request<{ success: boolean; message: string }>(`/api/pets/${id}`, { method: 'DELETE' }),
  toggleMissingStatus: (id: string, status: 'missing' | 'safe', last_seen_location?: string, description?: string) =>
    request<{ success: boolean; pet: Pet; is_missing: boolean }>(`/api/pets/${id}/missing-status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, last_seen_location, description }),
    }),

  // Public Emergency Profile & Sightings
  getPublicPetProfile: (identifier: string) => request<any>(`/api/public/pet/${identifier}`),
  reportPublicSighting: (identifier: string, data: { location: string; reporter_name?: string; reporter_phone?: string; notes?: string; details?: string; contact?: string }) =>
    request<any>(`/api/public/pet/${identifier}/sighting`, { method: 'POST', body: JSON.stringify(data) }),

  // Vaccinations
  getVaccinations: (petId?: string) => request<VaccinationRecord[]>(petId ? `/api/vaccinations?pet_id=${petId}` : '/api/vaccinations'),
  createVaccination: (data: Partial<VaccinationRecord>) => request<VaccinationRecord>('/api/vaccinations', { method: 'POST', body: JSON.stringify(data) }),
  requestVerification: (id: string) => request<VaccinationRecord>(`/api/vaccinations/${id}/request-verify`, { method: 'POST' }),
  verifyVaccination: (id: string, action: 'verify' | 'reject' | 'request_correction', notes?: string) =>
    request<VaccinationRecord>(`/api/vaccinations/${id}/verify`, { method: 'PATCH', body: JSON.stringify({ action, notes }) }),

  // Vet Records (Checkups)
  getVetRecords: (petId?: string) => request<VetRecord[]>(petId ? `/api/vet-records?pet_id=${petId}` : '/api/vet-records'),
  createVetRecord: (data: Partial<VetRecord>) => request<VetRecord>('/api/vet-records', { method: 'POST', body: JSON.stringify(data) }),

  // Medications
  getMedications: (petId?: string) => request<Medication[]>(petId ? `/api/medications?pet_id=${petId}` : '/api/medications'),
  createMedication: (data: Partial<Medication>) => request<Medication>('/api/medications', { method: 'POST', body: JSON.stringify(data) }),
  toggleMedication: (id: string, active: boolean) => request<Medication>(`/api/medications/${id}`, { method: 'PATCH', body: JSON.stringify({ active }) }),

  // Incidents
  getIncidents: () => request<IncidentReport[]>('/api/incidents'),
  reportIncident: (data: Partial<IncidentReport>) => request<{ incident: IncidentReport; safety_advisory: string }>('/api/incidents', { method: 'POST', body: JSON.stringify(data) }),
  updateIncidentStatus: (id: string, status: string, veterinary_notes?: string) =>
    request<IncidentReport>(`/api/incidents/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, veterinary_notes }) }),

  // Lost Pets
  getLostPets: () => request<LostPetReport[]>('/api/lost-pets'),
  reportLostPet: (data: Partial<LostPetReport>) => request<LostPetReport>('/api/lost-pets', { method: 'POST', body: JSON.stringify(data) }),
  addLostPetSighting: (id: string, sighting: { location: string; details: string; reporter_contact: string }) =>
    request<any>(`/api/lost-pets/${id}/sightings`, { method: 'POST', body: JSON.stringify(sighting) }),
  markPetFound: (id: string) => request<LostPetReport>(`/api/lost-pets/${id}/found`, { method: 'PATCH' }),

  // Providers & Vets
  getProviders: (type?: string) => request<ServiceProvider[]>(type ? `/api/providers?type=${type}` : '/api/providers'),
  verifyProvider: (id: string) => request<ServiceProvider>(`/api/providers/${id}/verify`, { method: 'PATCH' }),
  getVeterinarians: () => request<Veterinarian[]>('/api/veterinarians'),
  verifyVeterinarian: (id: string) => request<Veterinarian>(`/api/veterinarians/${id}/verify`, { method: 'PATCH' }),

  // Bookings
  getBookings: () => request<Booking[]>('/api/bookings'),
  createBooking: (data: Partial<Booking>) => request<Booking>('/api/bookings', { method: 'POST', body: JSON.stringify(data) }),
  updateBookingStatus: (id: string, status: string) => request<Booking>(`/api/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  // Products
  getProducts: (category?: string) => request<Product[]>(category ? `/api/products?category=${category}` : '/api/products'),
  placeOrder: (data: any) => request<{ success: boolean; order_id: string }>('/api/orders', { method: 'POST', body: JSON.stringify(data) }),

  // Notifications
  getNotifications: () => request<NotificationItem[]>('/api/notifications'),
  markNotificationRead: (id: string) => request<{ success: boolean }>(`/api/notifications/${id}/read`, { method: 'PATCH' }),

  // Admin
  getAdminStats: () => request<AdminStats>('/api/admin/stats'),
  resetDemoDatabase: () => request<{ success: boolean; message: string }>('/api/admin/reset-demo', { method: 'POST' }),

  // AI Assistant & Risk Screening
  chatWithAI: (message: string, pet_id?: string) => request<{ text: string }>('/api/ai/chat', { method: 'POST', body: JSON.stringify({ message, pet_id }) }),
  screenHealthRisk: (observations: string[], pet_id?: string) => request<HealthRiskCheckResult>('/api/ai/risk-screen', { method: 'POST', body: JSON.stringify({ observations, pet_id }) }),
};
