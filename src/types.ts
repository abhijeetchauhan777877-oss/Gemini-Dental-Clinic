export interface VerifiedService {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  iconName: string;
  category: 'core' | 'cosmetic' | 'ortho' | 'preventive';
}

export interface VerifiedReview {
  id: string;
  author: string;
  rating: number;
  dateText: string;
  comment: string;
  treatmentMentioned?: string;
  source: 'Google Maps Review';
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  address: {
    line1: string;
    line2: string;
    landmark: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
  };
  phone: string;
  phoneFormatted: string;
  whatsapp: string;
  rating: number;
  reviewCount: number;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  doctor: {
    name: string;
    title: string;
    qualifications: string;
    experienceYears: number;
    specialization: string;
    about: string;
  };
}

export interface AppointmentFormData {
  patientName: string;
  phone: string;
  preferredDate: string;
  preferredTimeSlot: string;
  serviceId: string;
  symptomsNote: string;
}
