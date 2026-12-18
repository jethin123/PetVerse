import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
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
  UserRole,
} from '../types';
import { api, setAuthToken, setAuthUserId } from '../services/api';
import {
  INITIAL_USERS,
  INITIAL_PETS,
  INITIAL_VACCINATIONS,
  INITIAL_VET_RECORDS,
  INITIAL_MEDICATIONS,
  INITIAL_INCIDENTS,
  INITIAL_LOST_PETS,
  INITIAL_VETS,
  INITIAL_PROVIDERS,
  INITIAL_BOOKINGS,
  INITIAL_PRODUCTS,
  INITIAL_NOTIFICATIONS,
} from '../data/seedData';

export type AppView =
  | 'landing'
  | 'dashboard'
  | 'my-pets'
  | 'add-pet'
  | 'pet-identity'
  | 'health-passport'
  | 'vaccinations'
  | 'checkups'
  | 'medications'
  | 'emergency-mode'
  | 'incidents'
  | 'lost-pets'
  | 'services'
  | 'pet-taxi'
  | 'grooming'
  | 'boarding'
  | 'shop'
  | 'ai-assistant'
  | 'risk-screening'
  | 'vet-dashboard'
  | 'vet-verification'
  | 'provider-dashboard'
  | 'admin-dashboard'
  | 'public-emergency-view'
  | 'onboarding'
  | 'settings'
  | 'login'
  | 'signup'
  | 'demo-mode';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  currentUser: UserProfile;
  allUsers: UserProfile[];
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  pets: Pet[];
  selectedPetId: string;
  setSelectedPetId: (id: string) => void;
  selectedPet: Pet | undefined;
  vaccinations: VaccinationRecord[];
  vetRecords: VetRecord[];
  medications: Medication[];
  incidents: IncidentReport[];
  lostPets: LostPetReport[];
  providers: ServiceProvider[];
  vets: Veterinarian[];
  bookings: Booking[];
  products: Product[];
  notifications: NotificationItem[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toasts: ToastMessage[];
  addToast: (type: 'success' | 'error' | 'info' | 'warning', title: string, message: string) => void;
  removeToast: (id: string) => void;
  activeQrPet: Pet | null;
  setActiveQrPet: (pet: Pet | null) => void;
  emergencyModalOpen: boolean;
  setEmergencyModalOpen: (open: boolean) => void;
  publicPetverseTarget: string | null;
  setPublicPetverseTarget: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLoading: boolean;

  // Actions
  switchRole: (role: UserRole) => Promise<void>;
  switchAccountUser: (userId: string) => Promise<void>;
  loginUser: (email: string, role?: string) => Promise<void>;
  signupUser: (payload: any) => Promise<void>;
  logoutUser: () => void;
  createNewPet: (data: any) => Promise<Pet>;
  updatePetData: (id: string, data: Partial<Pet>) => Promise<void>;
  deletePetData: (id: string) => Promise<void>;
  addNewVaccination: (data: any) => Promise<void>;
  requestVetVerification: (vacId: string) => Promise<void>;
  vetVerifyVaccination: (vacId: string, action: 'verify' | 'reject' | 'request_correction', notes?: string) => Promise<void>;
  toggleMissingStatus: (petId: string, status: 'missing' | 'safe', lastSeen?: string, desc?: string) => Promise<void>;
  addNewCheckup: (data: any) => Promise<void>;
  addNewMedication: (data: any) => Promise<void>;
  toggleMedicationActive: (id: string, active: boolean) => Promise<void>;
  submitIncidentReport: (data: any) => Promise<{ incident: IncidentReport; safety_advisory: string }>;
  updateIncidentStatus: (id: string, status: string, notes?: string) => Promise<void>;
  reportLostPet: (data: any) => Promise<void>;
  submitSighting: (lostId: string, sighting: any) => Promise<void>;
  markLostPetFound: (lostId: string) => Promise<void>;
  createServiceBooking: (data: any) => Promise<void>;
  updateBookingStatus: (id: string, status: string) => Promise<void>;
  markNotificationAsRead: (id: string) => Promise<void>;
  verifyProviderAccount: (id: string) => Promise<void>;
  verifyVetAccount: (id: string) => Promise<void>;
  resetDemoDatabase: () => Promise<void>;
  refreshAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USERS[0]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);
  const [selectedPetId, setSelectedPetId] = useState<string>(INITIAL_PETS[0]?.id || 'pet_1');
  const [vaccinations, setVaccinations] = useState<VaccinationRecord[]>(INITIAL_VACCINATIONS);
  const [vetRecords, setVetRecords] = useState<VetRecord[]>(INITIAL_VET_RECORDS);
  const [medications, setMedications] = useState<Medication[]>(INITIAL_MEDICATIONS);
  const [incidents, setIncidents] = useState<IncidentReport[]>(INITIAL_INCIDENTS);
  const [lostPets, setLostPets] = useState<LostPetReport[]>(INITIAL_LOST_PETS);
  const [providers, setProviders] = useState<ServiceProvider[]>(INITIAL_PROVIDERS);
  const [vets, setVets] = useState<Veterinarian[]>(INITIAL_VETS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeQrPet, setActiveQrPet] = useState<Pet | null>(null);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [publicPetverseTarget, setPublicPetverseTarget] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const selectedPet = useMemo(() => {
    return pets.find((p) => p.id === selectedPetId) || pets[0];
  }, [pets, selectedPetId]);

  const addToast = (type: 'success' | 'error' | 'info' | 'warning', title: string, message: string) => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 5500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync data from server
  const refreshAllData = async () => {
    try {
      setIsLoading(true);
      const [
        meRes,
        usersData,
        petsData,
        vacsData,
        vetsData,
        medsData,
        incsData,
        lostData,
        provsData,
        vetsList,
        bksData,
        prodsData,
        notifsData,
      ] = await Promise.all([
        api.getMe().catch(() => ({ user: INITIAL_USERS[0] })),
        api.getUsers().catch(() => INITIAL_USERS),
        api.getPets().catch(() => INITIAL_PETS),
        api.getVaccinations().catch(() => INITIAL_VACCINATIONS),
        api.getVetRecords().catch(() => INITIAL_VET_RECORDS),
        api.getMedications().catch(() => INITIAL_MEDICATIONS),
        api.getIncidents().catch(() => INITIAL_INCIDENTS),
        api.getLostPets().catch(() => INITIAL_LOST_PETS),
        api.getProviders().catch(() => INITIAL_PROVIDERS),
        api.getVeterinarians().catch(() => INITIAL_VETS),
        api.getBookings().catch(() => INITIAL_BOOKINGS),
        api.getProducts().catch(() => INITIAL_PRODUCTS),
        api.getNotifications().catch(() => INITIAL_NOTIFICATIONS),
      ]);

      if (meRes?.user) setCurrentUser(meRes.user);
      if (usersData && Array.isArray(usersData)) setAllUsers(usersData);
      if (petsData) setPets(petsData);
      if (vacsData) setVaccinations(vacsData);
      if (vetsData) setVetRecords(vetsData);
      if (medsData) setMedications(medsData);
      if (incsData) setIncidents(incsData);
      if (lostData) setLostPets(lostData);
      if (provsData) setProviders(provsData);
      if (vetsList) setVets(vetsList);
      if (bksData) setBookings(bksData);
      if (prodsData) setProducts(prodsData);
      if (notifsData) setNotifications(notifsData);
    } catch (err) {
      console.error('Data sync failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  const switchRole = async (role: UserRole) => {
    try {
      setIsLoading(true);
      const res = await api.switchDemoRole(role);
      if (res?.user) {
        setAuthToken(res.token);
        setAuthUserId(res.user.id);
        setCurrentUser(res.user);
        addToast('info', 'Active Persona Switched', `Now signed in as ${res.user.name} (${role.replace('_', ' ').toUpperCase()})`);

        // Switch view appropriately
        if (role === 'veterinarian') {
          setActiveView('vet-dashboard');
        } else if (role === 'service_provider') {
          setActiveView('provider-dashboard');
        } else if (role === 'admin') {
          setActiveView('admin-dashboard');
        } else {
          setActiveView('dashboard');
        }
      }
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Error Switching Role', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const switchAccountUser = async (userId: string) => {
    try {
      setIsLoading(true);
      const res = await api.switchAccount(userId);
      if (res?.user) {
        setAuthToken(res.token);
        setAuthUserId(res.user.id);
        setCurrentUser(res.user);
        addToast('info', 'Account Switched', `Active session: ${res.user.name} (${(res.user.role || '').replace('_', ' ').toUpperCase()})`);

        if (res.user.role === 'veterinarian') {
          setActiveView('vet-dashboard');
        } else if (res.user.role === 'service_provider') {
          setActiveView('provider-dashboard');
        } else if (res.user.role === 'admin') {
          setActiveView('admin-dashboard');
        } else {
          setActiveView('dashboard');
        }
      }
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Switch Account Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loginUser = async (email: string, role?: string) => {
    try {
      setIsLoading(true);
      const res = await api.login(email, role);
      if (res?.user) {
        setAuthToken(res.token);
        setAuthUserId(res.user.id);
        setCurrentUser(res.user);
        addToast('success', 'Welcome back!', `Signed in as ${res.user.name}`);
        if (res.user.role === 'veterinarian') setActiveView('vet-dashboard');
        else if (res.user.role === 'service_provider') setActiveView('provider-dashboard');
        else if (res.user.role === 'admin') setActiveView('admin-dashboard');
        else setActiveView('dashboard');
      }
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Login Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const signupUser = async (payload: any) => {
    try {
      setIsLoading(true);
      const res = await api.signup(payload);
      if (res?.user) {
        setAuthToken(res.token);
        setAuthUserId(res.user.id);
        setCurrentUser(res.user);
        addToast('success', 'Welcome to Petverse!', `Account created for ${res.user.name}`);
        if (res.user.role === 'pet_owner') {
          setActiveView('onboarding');
        } else if (res.user.role === 'veterinarian') {
          setActiveView('vet-dashboard');
        } else {
          setActiveView('provider-dashboard');
        }
      }
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Signup Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const logoutUser = () => {
    setAuthToken(null);
    setAuthUserId(null);
    setCurrentUser(INITIAL_USERS[0]);
    setActiveView('landing');
    addToast('info', 'Signed Out', 'You have been safely signed out.');
  };

  const createNewPet = async (data: any) => {
    try {
      setIsLoading(true);
      const created = await api.createPet(data);
      setPets((prev) => [...prev, created]);
      setSelectedPetId(created.id);
      addToast('success', 'Petverse ID Created!', `${created.name} registered with ID: ${created.petverse_id}`);
      await refreshAllData();
      return created;
    } catch (err: any) {
      addToast('error', 'Pet Registration Failed', err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updatePetData = async (id: string, data: Partial<Pet>) => {
    try {
      const updated = await api.updatePet(id, data);
      setPets((prev) => prev.map((p) => (p.id === id ? updated : p)));
      addToast('success', 'Pet Profile Updated', 'Information successfully saved.');
    } catch (err: any) {
      addToast('error', 'Update Failed', err.message);
    }
  };

  const deletePetData = async (id: string) => {
    try {
      setIsLoading(true);
      await api.deletePet(id);
      setPets((prev) => prev.filter((p) => p.id !== id));
      if (selectedPetId === id) {
        const remaining = pets.filter((p) => p.id !== id);
        if (remaining.length > 0) {
          setSelectedPetId(remaining[0].id);
        }
      }
      addToast('info', 'Pet Profile Removed', 'Pet identity and associated records permanently deleted.');
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Delete Pet Failed', err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const addNewVaccination = async (data: any) => {
    try {
      setIsLoading(true);
      const record = await api.createVaccination(data);
      setVaccinations((prev) => [record, ...prev]);
      addToast('success', 'Vaccination Record Added', `${record.vaccine_name} saved to health passport.`);
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Error Saving Vaccine', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const requestVetVerification = async (vacId: string) => {
    try {
      const updated = await api.requestVerification(vacId);
      setVaccinations((prev) => prev.map((v) => (v.id === vacId ? updated : v)));
      addToast('info', 'Verification Requested', 'Your vet has received the record for official verification.');
    } catch (err: any) {
      addToast('error', 'Request Failed', err.message);
    }
  };

  const vetVerifyVaccination = async (vacId: string, action: 'verify' | 'reject' | 'request_correction', notes?: string) => {
    try {
      const updated = await api.verifyVaccination(vacId, action, notes);
      setVaccinations((prev) => prev.map((v) => (v.id === vacId ? updated : v)));
      let toastTitle = 'Record Verified ✓';
      let toastMsg = 'Vaccination certified with licensed veterinarian seal.';
      if (action === 'reject') {
        toastTitle = 'Verification Rejected';
        toastMsg = 'Record rejected. Owner has been notified with clinical feedback.';
      } else if (action === 'request_correction') {
        toastTitle = 'Correction Requested';
        toastMsg = 'Requested clarification/batch details from owner.';
      }
      addToast(
        action === 'verify' ? 'success' : 'warning',
        toastTitle,
        toastMsg
      );
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Verification Action Failed', err.message);
    }
  };

  const toggleMissingStatus = async (petId: string, status: 'missing' | 'safe', lastSeen?: string, desc?: string) => {
    try {
      setIsLoading(true);
      const res = await api.toggleMissingStatus(petId, status, lastSeen, desc);
      setPets((prev) => prev.map((p) => (p.id === petId ? res.pet : p)));
      addToast(
        status === 'missing' ? 'warning' : 'success',
        status === 'missing' ? 'Emergency Alert Active 🚨' : 'Safe & Reunited 🎉',
        status === 'missing'
          ? 'Collar QR is now broadcasting an active emergency missing alert.'
          : 'Pet status marked safe. Emergency missing alert resolved.'
      );
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Status Update Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addNewCheckup = async (data: any) => {
    try {
      const record = await api.createVetRecord(data);
      setVetRecords((prev) => [record, ...prev]);
      addToast('success', 'Checkup Logged', 'Clinical notes and vitals recorded.');
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Checkup Save Failed', err.message);
    }
  };

  const addNewMedication = async (data: any) => {
    try {
      const med = await api.createMedication(data);
      setMedications((prev) => [med, ...prev]);
      addToast('success', 'Medication Schedule Added', `Reminder set for ${med.reminder_time}.`);
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Medication Save Failed', err.message);
    }
  };

  const toggleMedicationActive = async (id: string, active: boolean) => {
    try {
      const updated = await api.toggleMedication(id, active);
      setMedications((prev) => prev.map((m) => (m.id === id ? updated : m)));
      addToast('info', 'Schedule Updated', active ? 'Medication resumed.' : 'Medication marked completed.');
    } catch (err: any) {
      addToast('error', 'Update Failed', err.message);
    }
  };

  const submitIncidentReport = async (data: any) => {
    try {
      setIsLoading(true);
      const res = await api.reportIncident(data);
      setIncidents((prev) => [res.incident, ...prev]);
      addToast('warning', 'Incident Logged', 'Case report registered. Please review emergency medical instructions.');
      await refreshAllData();
      return res;
    } catch (err: any) {
      addToast('error', 'Incident Reporting Failed', err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateIncidentStatus = async (id: string, status: string, notes?: string) => {
    try {
      const updated = await api.updateIncidentStatus(id, status, notes);
      setIncidents((prev) => prev.map((i) => (i.id === id ? updated : i)));
      addToast('success', 'Incident Case Updated', `Status changed to ${status.replace('_', ' ').toUpperCase()}`);
    } catch (err: any) {
      addToast('error', 'Update Failed', err.message);
    }
  };

  const reportLostPet = async (data: any) => {
    try {
      setIsLoading(true);
      const rep = await api.reportLostPet(data);
      setLostPets((prev) => [rep, ...prev]);
      addToast('warning', 'Emergency Search Broadcast Active', `Community alert dispatched for ${rep.pet_name}.`);
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Lost Pet Broadcast Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const submitSighting = async (lostId: string, sighting: any) => {
    try {
      const newSighting = await api.addLostPetSighting(lostId, sighting);
      setLostPets((prev) =>
        prev.map((l) => (l.id === lostId ? { ...l, status: 'sighted', sightings: [...(l.sightings || []), newSighting] } : l))
      );
      addToast('success', 'Sighting Reported! 🙏', 'The owner has been notified immediately.');
    } catch (err: any) {
      addToast('error', 'Sighting Report Failed', err.message);
    }
  };

  const markLostPetFound = async (lostId: string) => {
    try {
      const updated = await api.markPetFound(lostId);
      setLostPets((prev) => prev.map((l) => (l.id === lostId ? updated : l)));
      addToast('success', 'Pet Reunited! 🎉', 'Lost alert resolved and marked reunited.');
    } catch (err: any) {
      addToast('error', 'Update Failed', err.message);
    }
  };

  const createServiceBooking = async (data: any) => {
    try {
      setIsLoading(true);
      const bk = await api.createBooking(data);
      setBookings((prev) => [bk, ...prev]);
      addToast('success', 'Service Booked!', `Appointment for ${bk.service_name} on ${bk.date} confirmed.`);
      await refreshAllData();
    } catch (err: any) {
      addToast('error', 'Booking Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const bk = await api.updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === id ? bk : b)));
      addToast('info', 'Booking Updated', `Status is now ${status.toUpperCase()}`);
    } catch (err: any) {
      addToast('error', 'Update Failed', err.message);
    }
  };

  const markNotificationAsRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch (err) {
      console.error(err);
    }
  };

  const verifyProviderAccount = async (id: string) => {
    try {
      const prov = await api.verifyProvider(id);
      setProviders((prev) => prev.map((p) => (p.id === id ? prov : p)));
      addToast('success', 'Provider Verified', `${prov.business_name} approved.`);
    } catch (err: any) {
      addToast('error', 'Verification Failed', err.message);
    }
  };

  const verifyVetAccount = async (id: string) => {
    try {
      const vet = await api.verifyVeterinarian(id);
      setVets((prev) => prev.map((v) => (v.id === id ? vet : v)));
      addToast('success', 'Veterinarian Verified', `Dr. ${vet.name} verified.`);
    } catch (err: any) {
      addToast('error', 'Verification Failed', err.message);
    }
  };

  const resetDemoDatabase = async () => {
    try {
      setIsLoading(true);
      await api.resetDemoDatabase();
      await refreshAllData();
      addToast('info', 'Database Reset', 'Petverse demo data reset to clean initial state.');
    } catch (err: any) {
      addToast('error', 'Reset Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { product, quantity: 1 }];
    });
    addToast('success', 'Added to Cart 🛍️', `${product.name} added to your basket.`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        allUsers,
        activeView,
        setActiveView,
        pets,
        selectedPetId,
        setSelectedPetId,
        selectedPet,
        vaccinations,
        vetRecords,
        medications,
        incidents,
        lostPets,
        providers,
        vets,
        bookings,
        products,
        notifications,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        toasts,
        addToast,
        removeToast,
        activeQrPet,
        setActiveQrPet,
        emergencyModalOpen,
        setEmergencyModalOpen,
        publicPetverseTarget,
        setPublicPetverseTarget,
        searchQuery,
        setSearchQuery,
        isLoading,
        switchRole,
        switchAccountUser,
        loginUser,
        signupUser,
        logoutUser,
        createNewPet,
        updatePetData,
        deletePetData,
        addNewVaccination,
        requestVetVerification,
        vetVerifyVaccination,
        toggleMissingStatus,
        addNewCheckup,
        addNewMedication,
        toggleMedicationActive,
        submitIncidentReport,
        updateIncidentStatus,
        reportLostPet,
        submitSighting,
        markLostPetFound,
        createServiceBooking,
        updateBookingStatus,
        markNotificationAsRead,
        verifyProviderAccount,
        verifyVetAccount,
        resetDemoDatabase,
        refreshAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
