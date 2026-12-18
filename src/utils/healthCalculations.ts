import { Pet, VaccinationRecord, VetRecord, Medication } from '../types';

export type CalculatedVaccineStatus = 'current' | 'due_soon' | 'overdue' | 'unknown';

export interface VaccineStatusInfo {
  status: CalculatedVaccineStatus;
  label: string;
  badgeClass: string;
  colorClass: string;
  daysUntilDue?: number;
  daysRemaining?: number;
  description: string;
}

/**
 * Calculates individual vaccination status based on next_due_date.
 * If > 30 days away: CURRENT
 * If within 30 days (0 to 30): DUE SOON
 * If past due date (< 0): OVERDUE
 * If no due date or record: UNKNOWN
 */
export function calculateVaccineStatus(nextDueDate?: string): VaccineStatusInfo {
  if (!nextDueDate) {
    return {
      status: 'unknown',
      label: 'VACCINATION UNKNOWN',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      colorClass: 'text-slate-600',
      daysUntilDue: 0,
      daysRemaining: 0,
      description: 'No valid vaccination record or renewal date registered.',
    };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(nextDueDate);
  dueDate.setHours(0, 0, 0, 0);

  if (isNaN(dueDate.getTime())) {
    return {
      status: 'unknown',
      label: 'VACCINATION UNKNOWN',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      colorClass: 'text-slate-600',
      daysUntilDue: 0,
      daysRemaining: 0,
      description: 'Invalid renewal schedule format.',
    };
  }

  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      status: 'overdue',
      label: 'VACCINATION OVERDUE',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      colorClass: 'text-rose-600',
      daysUntilDue: diffDays,
      daysRemaining: diffDays,
      description: `Expired ${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? '' : 's'} ago. Renewal required.`,
    };
  }

  if (diffDays <= 30) {
    return {
      status: 'due_soon',
      label: 'VACCINATION DUE SOON',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
      colorClass: 'text-amber-600',
      daysUntilDue: diffDays,
      daysRemaining: diffDays,
      description: `Booster due in ${diffDays} day${diffDays === 1 ? '' : 's'}.`,
    };
  }

  return {
    status: 'current',
    label: 'VACCINATION CURRENT',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    colorClass: 'text-emerald-600',
    daysUntilDue: diffDays,
    daysRemaining: diffDays,
    description: `Protected. Renewal due in ${diffDays} days (${nextDueDate}).`,
  };
}

/**
 * Calculates overall pet vaccination status across all assigned records.
 */
export function calculateOverallPetVaccineStatus(vaccinations: VaccinationRecord[]): VaccineStatusInfo {
  if (!vaccinations || vaccinations.length === 0) {
    return {
      status: 'unknown',
      label: 'VACCINATION UNKNOWN',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      colorClass: 'text-slate-600',
      description: 'No immunization history recorded for this pet.',
    };
  }

  // Check all records
  const statuses = vaccinations.map((v) => calculateVaccineStatus(v.next_due_date));

  // If any vaccine is overdue -> OVERDUE
  const overdueItem = statuses.find((s) => s.status === 'overdue');
  if (overdueItem) {
    return {
      status: 'overdue',
      label: 'VACCINATION OVERDUE',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      colorClass: 'text-rose-600',
      daysUntilDue: overdueItem.daysUntilDue,
      description: 'One or more required vaccinations have passed their renewal date.',
    };
  }

  // If any vaccine is due soon -> DUE SOON
  const dueSoonItem = statuses.find((s) => s.status === 'due_soon');
  if (dueSoonItem) {
    return {
      status: 'due_soon',
      label: 'VACCINATION DUE SOON',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
      colorClass: 'text-amber-600',
      daysUntilDue: dueSoonItem.daysUntilDue,
      description: 'Immunization renewal due within the next 30 days.',
    };
  }

  // Otherwise -> CURRENT
  return {
    status: 'current',
    label: 'VACCINATION CURRENT',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    colorClass: 'text-emerald-600',
    description: 'All recorded vaccinations are active and within valid schedule.',
  };
}

/**
 * Extracts and calculates rabies vaccination information for emergency & bite desk.
 */
export function getRabiesVaccineInfo(vaccinations: VaccinationRecord[]) {
  const rabiesRecord = (vaccinations || []).find((v) =>
    v.vaccine_name.toLowerCase().includes('rabies')
  );

  if (!rabiesRecord) {
    return {
      record: undefined,
      status: 'unknown' as const,
      label: 'RABIES UNKNOWN',
      badgeClass: 'bg-slate-100 text-slate-700',
      isVerified: false,
      administeredDate: 'None on record',
      nextDueDate: 'None on record',
      clinic: 'Not specified',
    };
  }

  const statusInfo = calculateVaccineStatus(rabiesRecord.next_due_date);
  const isVerified = rabiesRecord.verification_status === 'vet_verified';

  return {
    record: rabiesRecord,
    status: statusInfo.status,
    label: `RABIES ${statusInfo.status.toUpperCase().replace('_', ' ')}`,
    badgeClass: statusInfo.badgeClass,
    isVerified,
    administeredDate: rabiesRecord.administered_date || 'Enrolled',
    nextDueDate: rabiesRecord.next_due_date || 'Annual',
    clinic: rabiesRecord.clinic_name || 'Veterinary Clinical Network',
  };
}

export interface CareScoreItem {
  category: string;
  points: number;
  maxPoints: number;
  achieved: boolean;
  description: string;
}

export interface CareScoreResult {
  score: number;
  level: 'OPTIMAL' | 'GOOD' | 'ATTENTION_NEEDED';
  rating: string;
  color: string;
  colorClass: string;
  breakdown: CareScoreItem[];
  disclaimer: string;
}

/**
 * Transparent, data-driven Pet Care Score (0-100).
 * Based on:
 * - Vaccination status & verification (+30)
 * - Veterinary checkup within 12 months (+25)
 * - Complete identity & microchip profile (+20)
 * - Emergency contact registered (+15)
 * - Allergy & condition profile documented (+10)
 */
export function calculatePetCareScore(
  pet: Pet,
  vaccinations: VaccinationRecord[] = [],
  vetRecords: VetRecord[] = [],
  medications: Medication[] = []
): CareScoreResult {
  const breakdown: CareScoreItem[] = [];

  // 1. Vaccination Compliance (Up to 30 points)
  const vacStatus = calculateOverallPetVaccineStatus(vaccinations);
  let vacPoints = 0;
  let vacDesc = '';

  if (vacStatus.status === 'current') {
    const hasVetVerified = vaccinations.some((v) => v.verification_status === 'vet_verified');
    vacPoints = hasVetVerified ? 30 : 25;
    vacDesc = hasVetVerified
      ? 'All immunizations are current and verified by a licensed veterinarian.'
      : 'Vaccinations are up to date (owner logged).';
  } else if (vacStatus.status === 'due_soon') {
    vacPoints = 15;
    vacDesc = 'Booster immunization is due within 30 days.';
  } else if (vacStatus.status === 'overdue') {
    vacPoints = 5;
    vacDesc = 'One or more vaccinations are overdue for renewal.';
  } else {
    vacPoints = 0;
    vacDesc = 'No vaccination history logged.';
  }

  breakdown.push({
    category: 'Immunization Schedule',
    points: vacPoints,
    maxPoints: 30,
    achieved: vacPoints >= 25,
    description: vacDesc,
  });

  // 2. Recent Veterinary Checkup (Up to 25 points)
  const petVetRecords = (vetRecords || []).filter((r) => r.pet_id === pet.id);
  let checkupPoints = 0;
  let checkupDesc = '';

  if (petVetRecords.length > 0) {
    // Sort latest first
    const sorted = [...petVetRecords].sort((a, b) => {
      const dateA = new Date(a.visit_date || a.date || a.created_at || 0).getTime();
      const dateB = new Date(b.visit_date || b.date || b.created_at || 0).getTime();
      return dateB - dateA;
    });
    const latestDate = new Date(sorted[0].visit_date || sorted[0].date || sorted[0].created_at);
    const monthsAgo = (Date.now() - latestDate.getTime()) / (1000 * 60 * 60 * 24 * 30);

    if (monthsAgo <= 6) {
      checkupPoints = 25;
      checkupDesc = `Comprehensive clinical exam completed within last 6 months (${sorted[0].clinic || sorted[0].clinic_name}).`;
    } else if (monthsAgo <= 12) {
      checkupPoints = 20;
      checkupDesc = 'Annual wellness exam completed within the past 12 months.';
    } else {
      checkupPoints = 10;
      checkupDesc = 'Last recorded veterinary exam was over a year ago. Annual checkup recommended.';
    }
  } else {
    checkupPoints = 0;
    checkupDesc = 'No official veterinary checkup logged in passport.';
  }

  breakdown.push({
    category: 'Clinical Checkups',
    points: checkupPoints,
    maxPoints: 25,
    achieved: checkupPoints >= 20,
    description: checkupDesc,
  });

  // 3. Permanent Microchip & Identity Completeness (Up to 20 points)
  let identityPoints = 10; // Base Petverse ID
  let idDescParts: string[] = ['Permanent Petverse ID issued'];

  if (pet.microchip_number && pet.microchip_number.trim().length > 0) {
    identityPoints += 10;
    idDescParts.push(`ISO Microchip (${pet.microchip_number}) registered`);
  } else {
    idDescParts.push('Microchip number not yet recorded');
  }

  breakdown.push({
    category: 'Identification & Microchip',
    points: identityPoints,
    maxPoints: 20,
    achieved: identityPoints === 20,
    description: idDescParts.join('; ') + '.',
  });

  // 4. Emergency & Public Contact Safety (Up to 15 points)
  let emgPoints = 0;
  if (pet.emergency_contact_phone && pet.emergency_contact_phone.trim().length > 0) {
    emgPoints = 15;
  }
  breakdown.push({
    category: 'Emergency Dispatch Contact',
    points: emgPoints,
    maxPoints: 15,
    achieved: emgPoints === 15,
    description: emgPoints === 15
      ? `Active emergency contact phone configured (${pet.emergency_contact_phone}).`
      : 'Emergency contact phone number missing.',
  });

  // 5. Health Profile & Allergy Registry (Up to 10 points)
  const hasAllergyOrConditionInfo = (pet.allergies && pet.allergies.length > 0) || (pet.conditions && pet.conditions.length > 0) || (pet.medical_alert_notes && pet.medical_alert_notes.trim().length > 0);
  const healthPoints = hasAllergyOrConditionInfo ? 10 : 7;
  breakdown.push({
    category: 'Health Profile & Allergies',
    points: healthPoints,
    maxPoints: 10,
    achieved: healthPoints === 10,
    description: hasAllergyOrConditionInfo
      ? 'Allergies, conditions, and special handling instructions documented.'
      : 'Basic profile documented; no specific clinical allergies or conditions reported.',
  });

  const totalScore = breakdown.reduce((acc, curr) => acc + curr.points, 0);

  let level: 'OPTIMAL' | 'GOOD' | 'ATTENTION_NEEDED' = 'OPTIMAL';
  let color = 'text-emerald-600';
  let rating = 'Optimal Standing';
  if (totalScore < 70) {
    level = 'ATTENTION_NEEDED';
    color = 'text-amber-600';
    rating = 'Attention Needed';
  } else if (totalScore < 85) {
    level = 'GOOD';
    color = 'text-teal-600';
    rating = 'Good Standing';
  }

  return {
    score: totalScore,
    level,
    rating,
    color,
    colorClass: color,
    breakdown,
    disclaimer: 'The Pet Care Score is a wellness and documentation completeness index, NOT a veterinary or medical diagnosis.',
  };
}

/**
 * Standardized medical safety statements mandated by regulatory standards.
 */
export const MEDICAL_SAFETY_DISCLAIMERS = {
  GENERAL: 'Vaccination helps reduce preventable rabies risk, but does not guarantee zero risk.',
  BITE_INCIDENT: 'Any bite or scratch should be assessed promptly by an appropriate healthcare professional.',
  QR_PROFILE: 'Petverse provides verified clinical identity to assist healthcare providers during emergencies. Animal bites and scratches require timely medical evaluation.',
  PUBLIC_DISCLAIMER: 'Vaccination helps reduce preventable rabies risk, but does not guarantee zero risk. Any bite or scratch should be assessed promptly by an appropriate healthcare professional.',
};
