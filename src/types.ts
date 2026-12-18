export type UserRole = 'pet_owner' | 'veterinarian' | 'service_provider' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar_url?: string;
  clinic_name?: string;
  business_name?: string;
  is_verified?: boolean;
  status?: 'active' | 'suspended';
  onboarding_completed?: boolean;
  created_at: string;
}

export type Species = 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
export type Sex = 'male' | 'female';
export type HealthStatus = 'healthy' | 'attention_needed' | 'overdue';

export interface Pet {
  id: string;
  petverse_id: string; // e.g. PV-DOG-8F42A1
  owner_id: string;
  owner_name: string;
  name: string;
  species: Species;
  breed: string;
  sex: Sex;
  date_of_birth: string;
  age_display: string;
  color: string;
  weight_kg: number;
  microchip_number?: string;
  photo_url: string;
  allergies?: string[];
  conditions?: string[];
  medical_alert_notes?: string;
  current_medications?: string[];
  special_requirements?: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_token: string;
  care_score: number; // 0 - 100
  health_status: HealthStatus;
  created_at: string;
}

export type VerificationStatus = 'vet_verified' | 'owner_added' | 'pending_verification' | 'rejected' | 'needs_correction' | 'correction_requested';
export type VaccineDueStatus = 'current' | 'due_soon' | 'overdue' | 'unknown';

export interface VaccinationRecord {
  id: string;
  pet_id: string;
  pet_name: string;
  petverse_id?: string;
  vaccine_name: string;
  vaccine_type?: string;
  administered_date: string;
  next_due_date: string;
  veterinarian_id?: string;
  veterinarian_name?: string;
  clinic_name?: string;
  batch_number?: string;
  batch_lot_number?: string;
  verification_status: VerificationStatus;
  status: VaccineDueStatus;
  notes?: string;
  rejection_reason?: string;
  correction_notes?: string;
  verification_notes?: string;
  verified_by_vet?: string;
  verified_at?: string;
  added_by?: 'owner' | 'veterinarian';
  document_url?: string;
  created_at: string;
}

export interface VetRecord {
  id: string;
  pet_id: string;
  pet_name: string;
  veterinarian_id: string;
  veterinarian_name: string;
  clinic: string;
  clinic_name?: string;
  visit_date: string;
  date?: string;
  reason: string;
  notes: string;
  findings?: string;
  treatment: string;
  weight_kg?: number;
  follow_up_date?: string;
  created_at: string;
}

export interface Medication {
  id: string;
  pet_id: string;
  pet_name: string;
  medicine_name: string;
  dosage: string;
  frequency: string;
  instructions: string;
  start_date: string;
  end_date?: string;
  reminder_time: string;
  vet_name?: string;
  active: boolean;
  created_at: string;
}

export type IncidentType = 'bite' | 'scratch' | 'suspected_exposure' | 'other';
export type IncidentStatus = 'reported' | 'under_review' | 'veterinary_follow_up' | 'resolved';

export interface IncidentReport {
  id: string;
  incident_id?: string;
  pet_id?: string;
  pet_name?: string;
  petverse_id?: string;
  reporter_name: string;
  reporter_phone: string;
  incident_type: IncidentType;
  severity?: 'minor' | 'moderate' | 'severe';
  person_involved?: string;
  photo_url?: string;
  location: string;
  date_time: string;
  description: string;
  medical_attention_sought: boolean;
  rabies_status?: string;
  rabies_verified?: boolean;
  status: IncidentStatus;
  notes?: string;
  veterinary_notes?: string;
  created_at: string;
}

export type LostPetStatus = 'active_search' | 'sighted' | 'reunited' | 'lost' | 'found';

export interface LostPetSighting {
  id: string;
  date: string;
  location: string;
  details: string;
  reporter_contact: string;
}

export interface LostPetReport {
  id: string;
  pet_id: string;
  pet_name: string;
  petverse_id: string;
  species: Species;
  breed: string;
  photo_url: string;
  last_seen_location: string;
  last_seen_date: string;
  description: string;
  reward?: string;
  contact_phone: string;
  status: LostPetStatus;
  sightings: LostPetSighting[];
  created_at: string;
}

export type ProviderType = 'veterinary' | 'grooming' | 'pet_taxi' | 'boarding' | 'pet_walking' | 'home_vet' | 'adoption';

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
}

export interface ServiceProvider {
  id: string;
  user_id: string;
  provider_type: ProviderType;
  business_name: string;
  tagline: string;
  location: string;
  rating: number;
  review_count: number;
  pricing_summary: string;
  services: ServiceItem[];
  availability: string;
  verification_status: 'verified' | 'pending' | 'unverified';
  photo_url: string;
  phone?: string;
  email?: string;
}

export interface Veterinarian {
  id: string;
  user_id: string;
  name: string;
  clinic: string;
  qualification: string;
  registration_number: string;
  location: string;
  experience_years: number;
  verification_status: 'verified' | 'pending' | 'suspended';
  rating: number;
  avatar_url: string;
  phone: string;
  email: string;
}

export type BookingStatus = 'requested' | 'accepted' | 'driver_assigned' | 'on_the_way' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  user_id: string;
  user_name: string;
  pet_id: string;
  pet_name: string;
  provider_id: string;
  provider_name: string;
  service_type: ProviderType;
  service_name: string;
  price: number;
  date: string;
  time: string;
  pickup_location?: string;
  destination?: string;
  special_requirements?: string;
  status: BookingStatus;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Food' | 'Treats' | 'Grooming' | 'Dental Care' | 'Accessories' | 'Beds' | 'Toys' | 'Collars & Leashes' | 'Hygiene' | 'Health Support';
  price: number;
  original_price?: number;
  stock: number;
  description: string;
  image_url: string;
  suitable_species: Species[];
  suitable_age: string;
  rating: number;
  reviews_count: number;
  seller_name: string;
  recommended_for?: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'vaccination' | 'checkup' | 'medication' | 'verification' | 'booking' | 'incident' | 'lost_pet' | 'system';
  read: boolean;
  created_at: string;
  link?: string;
}

export interface HealthRiskCheckResult {
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  score_modifier: number;
  factors: string[];
  recommendations: string[];
  urgency: string;
  disclaimer: string;
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestedActions?: { label: string; action: string }[];
}

export interface AdminStats {
  total_users: number;
  total_pets: number;
  total_vaccinations: number;
  verified_vets: number;
  service_providers: number;
  total_incidents: number;
  active_lost_pets: number;
  total_bookings: number;
  compliance_rate: number;
  species_breakdown: { species: string; count: number }[];
  vaccine_status_breakdown: { status: string; count: number }[];
  incidents_by_type: { type: string; count: number }[];
  risk_clusters: { area: string; report_count: number; risk_level: string; note: string }[];
}

export type VetAccessStatus = 'pending' | 'accepted' | 'declined' | 'expired';

export interface VetAccessRequest {
  id: string;
  pet_id: string;
  pet_name: string;
  petverse_id: string;
  owner_id: string;
  owner_name: string;
  veterinarian_id: string;
  veterinarian_name: string;
  clinic_name?: string;
  requested_records: ('vaccinations' | 'health_records' | 'medications' | 'full_passport')[];
  purpose?: string;
  status: VetAccessStatus;
  created_at: string;
  expires_at?: string;
  responded_at?: string;
}

export interface AuditLogEntry {
  id: string;
  actor_id: string;
  actor_name: string;
  actor_role: UserRole;
  action: string;
  target_type: 'pet' | 'vaccination' | 'vet_record' | 'vet_access' | 'incident' | 'lost_pet' | 'booking' | 'user' | 'provider' | 'system';
  target_id: string;
  details?: string;
  timestamp: string;
}

