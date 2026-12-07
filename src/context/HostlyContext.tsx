import React, { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_HOSTELS, INITIAL_INQUIRIES } from '../data/hostels';
import { FilterState, GenderType, Hostel, Inquiry, UserProfile } from '../types/hostly';

const DEFAULT_FILTERS: FilterState = {
  maxDistanceKm: null,
  minRent: '',
  maxRent: '',
  gender: null,
  occupancies: [],
  facilities: [],
};

interface HostlyContextValue {
  user: UserProfile | null;
  signInAsStudent: (profile: Partial<UserProfile>) => void;
  signInAsOwner: (profile: Partial<UserProfile>) => void;
  signOut: () => void;
  updateCampus: (campus: string) => void;

  hostels: Hostel[];
  approvedHostels: Hostel[];
  ownerHostels: Hostel[];
  addListing: (listing: {
    name: string;
    gender: GenderType;
    monthlyRent: number;
    distanceKm: number;
    facilities: string[];
    photoCount: number;
  }) => void;

  savedIds: string[];
  toggleSaved: (id: string) => void;

  compareIds: string[];
  toggleCompare: (id: string) => void;

  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  getFilteredHostels: (candidateFilters?: FilterState, searchQuery?: string) => Hostel[];
  activeFilterCount: number;

  inquiries: Inquiry[];
  sendInquiry: (payload: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;

  addReview: (hostelId: string, rating: number, comment: string) => void;
}

const HostlyContext = createContext<HostlyContextValue | undefined>(undefined);

export function HostlyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>({
    role: 'student',
    name: 'Sheraz Akram',
    phone: '0331-3331440',
    email: 'sheraz@ucp.edu.pk',
    campus: 'UCP Lahore',
  });

  const [hostels, setHostels] = useState<Hostel[]>(INITIAL_HOSTELS);
  const [savedIds, setSavedIds] = useState<string[]>(['al-falah', 'scholars-inn', 'green-view']);
  const [compareIds, setCompareIds] = useState<string[]>(['al-falah', 'scholars-inn', 'green-view']);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [inquiries, setInquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);

  const signInAsStudent = (profile: Partial<UserProfile>) => {
    setUser({
      role: 'student',
      name: profile.name?.trim() || 'Sheraz Akram',
      phone: profile.phone?.trim() || '0331-3331440',
      email: profile.email?.trim() || 'sheraz@ucp.edu.pk',
      campus: profile.campus?.trim() || 'UCP Lahore',
    });
  };

  const signInAsOwner = (profile: Partial<UserProfile>) => {
    setUser({
      role: 'owner',
      name: profile.name?.trim() || 'Haji Muhammad Tariq',
      phone: profile.phone?.trim() || '0300-4123456',
      email: profile.email?.trim() || 'tariq.hostels@gmail.com',
      campus: 'UCP Lahore',
    });
  };

  const signOut = () => {
    setUser(null);
  };

  const updateCampus = (campus: string) => {
    setUser((prev) => (prev ? { ...prev, campus } : prev));
  };

  const approvedHostels = useMemo(
    () => hostels.filter((h) => h.status === 'Approved'),
    [hostels]
  );

  const ownerHostels = useMemo(
    () =>
      hostels.filter(
        (h) => h.ownerName === 'Haji Muhammad Tariq' || h.id.startsWith('custom-')
      ),
    [hostels]
  );

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const getFilteredHostels = (candidateFilters = filters, searchQuery = '') => {
    const query = searchQuery.trim().toLowerCase();
    const minRentNum = Number(candidateFilters.minRent.replace(/,/g, '')) || 0;
    const maxRentNum = Number(candidateFilters.maxRent.replace(/,/g, '')) || Infinity;

    return approvedHostels.filter((hostel) => {
      if (query) {
        const matchesQuery =
          hostel.name.toLowerCase().includes(query) ||
          hostel.block.toLowerCase().includes(query) ||
          hostel.address.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      if (
        candidateFilters.maxDistanceKm !== null &&
        hostel.distanceKm > candidateFilters.maxDistanceKm
      ) {
        return false;
      }

      if (hostel.monthlyRent < minRentNum || hostel.monthlyRent > maxRentNum) {
        return false;
      }

      if (candidateFilters.gender && hostel.gender !== candidateFilters.gender) {
        return false;
      }

      if (
        candidateFilters.occupancies.length > 0 &&
        !candidateFilters.occupancies.includes(hostel.roomType)
      ) {
        return false;
      }

      if (candidateFilters.facilities.length > 0) {
        const hasAll = candidateFilters.facilities.every((f) =>
          hostel.facilities.some((hf) => hf.toLowerCase().includes(f.toLowerCase()))
        );
        if (!hasAll) return false;
      }

      return true;
    });
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.maxDistanceKm !== null) count++;
    if (filters.minRent || filters.maxRent) count++;
    if (filters.gender) count++;
    count += filters.occupancies.length;
    count += filters.facilities.length;
    return count;
  }, [filters]);

  const sendInquiry = (payload: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: Inquiry = {
      ...payload,
      id: `inq-${Date.now()}`,
      createdAt: 'Just now',
      status: 'New',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const addReview = (hostelId: string, rating: number, comment: string) => {
    setHostels((prev) =>
      prev.map((h) => {
        if (h.id !== hostelId) return h;
        const newReview = {
          id: `rev-${Date.now()}`,
          author: user?.name || 'Sheraz Akram',
          program: `BSCS - ${user?.campus?.includes('UCP') ? 'UCP' : 'Student'}`,
          rating,
          comment: comment.trim(),
          createdAt: 'Just now',
        };
        const nextCount = h.reviewCount + 1;
        const nextRating = Number(
          (((h.rating * h.reviewCount) + rating) / nextCount).toFixed(1)
        );
        return {
          ...h,
          rating: nextRating,
          reviewCount: nextCount,
          reviews: [newReview, ...h.reviews],
        };
      })
    );
  };

  const addListing = (listing: {
    name: string;
    gender: GenderType;
    monthlyRent: number;
    distanceKm: number;
    facilities: string[];
    photoCount: number;
  }) => {
    const newHostel: Hostel = {
      id: `custom-${Date.now()}`,
      name: listing.name,
      ownerName: user?.name || 'Haji Muhammad Tariq',
      ownerPhone: user?.phone || '0300-4123456',
      ownerVerified: true,
      verified: false,
      status: 'Pending',
      submittedAt: 'Submitted Just Now',
      gender: listing.gender,
      monthlyRent: listing.monthlyRent,
      distanceKm: listing.distanceKm,
      walkMinutes: Math.max(3, Math.round(listing.distanceKm * 11)),
      address: 'Johar Town, Near UCP',
      block: 'Johar Town Block G',
      rating: 0,
      reviewCount: 0,
      roomType: '2-Seater',
      seatsLeft: 6,
      curfew: '11:30 PM',
      messIncluded: listing.facilities.includes('Mess') ? 'Yes (3x)' : 'No',
      facilities: listing.facilities,
      photoCount: listing.photoCount,
      views: 0,
      mapCoords: { topPct: 48, leftPct: 42 },
      reviews: [],
    };
    setHostels((prev) => [newHostel, ...prev]);
  };

  return (
    <HostlyContext.Provider
      value={{
        user,
        signInAsStudent,
        signInAsOwner,
        signOut,
        updateCampus,
        hostels,
        approvedHostels,
        ownerHostels,
        addListing,
        savedIds,
        toggleSaved,
        compareIds,
        toggleCompare,
        filters,
        setFilters,
        resetFilters,
        getFilteredHostels,
        activeFilterCount,
        inquiries,
        sendInquiry,
        addReview,
      }}
    >
      {children}
    </HostlyContext.Provider>
  );
}

export function useHostly() {
  const ctx = useContext(HostlyContext);
  if (!ctx) {
    throw new Error('useHostly must be used inside HostlyProvider');
  }
  return ctx;
}
