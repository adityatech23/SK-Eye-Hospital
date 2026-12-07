export type VerificationStatus = 'pending_review' | 'verified';

export interface HospitalProfile {
  name: string;
  tagline: string;
  address: string;
  cityStateZip: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  timings: {
    weekdays: string;
    saturday: string;
    sunday: string;
    emergencyNote: string;
  };
  mapCoordinates: {
    lat: number;
    lng: number;
    isPlaceholderLocation: boolean;
  };
  about: {
    introduction: string;
    mission: string;
    vision: string;
    philosophy: string;
    patientApproach: string;
    infrastructureOverview: string;
    isPlaceholderContent: boolean;
  };
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  evaluationSteps: string[];
  whoShouldConsult: string;
  diagnosticNotes: string;
  iconKey:
    | 'cataract'
    | 'glaucoma'
    | 'retina'
    | 'general'
    | 'pediatric'
    | 'lasik'
    | 'cornea'
    | 'diabetic'
    | 'dryeye'
    | 'contactlens';
  verificationStatus: VerificationStatus;
  availabilityNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface DoctorProfile {
  id: string;
  name: string;
  qualifications: string;
  specialization: string;
  experience: string;
  availability: string;
  bio: string;
  photoUrl: string | null;
  isPlaceholder: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Patient Spaces' | 'Clinical Care' | 'Diagnostics' | 'Surgical Suite';
  description: string;
  imageUrl: string;
  altText: string;
  isSampleImagery: boolean;
  availabilityNote: string;
}

export interface TestimonialItem {
  id: string;
  patientLabel: string;
  serviceCategory: string;
  quote: string;
  visitLabel: string;
  isPlaceholderDemo: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export type AppointmentStatus =
  | 'Pending Staff Approval'
  | 'Confirmed by Staff'
  | 'Reschedule Requested'
  | 'Cancelled';

export interface AppointmentEnquiry {
  id: string;
  referenceCode: string;
  patientName: string;
  mobileNumber: string;
  email: string;
  preferredDoctor: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
  emailNotificationPrepared: boolean;
  whatsappHandoffReady: boolean;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface HospitalContentState {
  profile: HospitalProfile;
  services: ServiceItem[];
  doctors: DoctorProfile[];
  facilities: FacilityItem[];
  testimonials: TestimonialItem[];
  whyChooseUs: WhyChooseUsItem[];
}

export interface IntegrationStatus {
  googleMapsConfigured: boolean;
  whatsappIntegration: 'configured' | 'placeholder_number';
  emailWebhookConfigured: boolean;
  appointmentWebhookConfigured: boolean;
  storageMode: 'local_json_database_ready';
}
