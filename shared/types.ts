export interface AppUser {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  role: string | null;
}

export type Provider = {
  id: number;
  name: string;
  role: string;
  age: number;
  hourlyRate: number;
  gender: string;
  rating: number;
  reviewCount: number;
  bio: string;
  imageUrl: string;
  location: string;
};

export type CaregiverProfile = {
  id: number;
  userId: string;
  serviceType: string;
  bio: string;
  hourlyRate: number;
  availability: string;
  location: string;
  yearsOfExperience: number;
  skills: string;
};

export type Appointment = {
  id: number;
  userId: string;
  providerId: number;
  providerName: string;
  providerRole: string;
  date: string;
  startTime: string;
  duration: number;
  status: string;
  notes: string;
  createdAt: string | null;
};
