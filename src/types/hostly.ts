export type GenderType = 'Boys' | 'Girls';
export type RoomOccupancy = '1-Seater' | '2-Seater' | '3-Seater';

export interface Review {
  id: string;
  author: string;
  program: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Hostel {
  id: string;
  name: string;
  ownerName: string;
  ownerPhone: string;
  ownerVerified: boolean;
  verified: boolean;
  status: 'Approved' | 'Pending';
  submittedAt?: string;
  gender: GenderType;
  monthlyRent: number;
  distanceKm: number;
  walkMinutes: number;
  address: string;
  block: string;
  rating: number;
  reviewCount: number;
  roomType: RoomOccupancy;
  seatsLeft: number;
  curfew: string;
  messIncluded: string; // e.g. 'Yes (3x)', 'Yes (2x)', 'No'
  facilities: string[];
  photoCount: number;
  views: number;
  mapCoords: { topPct: number; leftPct: number };
  reviews: Review[];
}

export interface FilterState {
  maxDistanceKm: number | null;
  minRent: string;
  maxRent: string;
  gender: GenderType | null;
  occupancies: RoomOccupancy[];
  facilities: string[];
}

export interface Inquiry {
  id: string;
  hostelId: string;
  hostelName: string;
  studentName: string;
  roomType: string;
  moveInMonth: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Replied';
}

export interface UserProfile {
  role: 'student' | 'owner';
  name: string;
  phone: string;
  email: string;
  campus: string;
}
