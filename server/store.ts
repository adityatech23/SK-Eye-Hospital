import fs from 'fs';
import path from 'path';
import { DEFAULT_HOSPITAL_DATA } from '../src/data/defaultHospitalData.ts';
import type {
  AppointmentEnquiry,
  AppointmentStatus,
  ContactEnquiry,
  HospitalContentState,
} from '../src/types/hospital.ts';

interface PersistedDatabase {
  content: HospitalContentState;
  appointments: AppointmentEnquiry[];
  contacts: ContactEnquiry[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'hospital-store.json');

function cloneDefaultData(): PersistedDatabase {
  return {
    content: structuredClone(DEFAULT_HOSPITAL_DATA),
    appointments: [],
    contacts: [],
  };
}

function ensureStoreLoaded(): PersistedDatabase {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial = cloneDefaultData();
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistedDatabase>;
    return {
      content: parsed.content ?? structuredClone(DEFAULT_HOSPITAL_DATA),
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    return cloneDefaultData();
  }
}

function saveStore(db: PersistedDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

export function getHospitalContent(): HospitalContentState {
  return ensureStoreLoaded().content;
}

export function updateHospitalContent(nextContent: HospitalContentState): HospitalContentState {
  const db = ensureStoreLoaded();
  db.content = nextContent;
  saveStore(db);
  return db.content;
}

export function listAppointments(): AppointmentEnquiry[] {
  return ensureStoreLoaded().appointments;
}

export function createAppointment(input: {
  patientName: string;
  mobileNumber: string;
  email: string;
  preferredDoctor: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: string;
  notes?: string;
}): AppointmentEnquiry {
  const db = ensureStoreLoaded();
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();

  const record: AppointmentEnquiry = {
    id: `appt-${Date.now()}-${randomPart.toLowerCase()}`,
    referenceCode: `SKEH-${datePart}-${randomPart}`,
    patientName: input.patientName.trim(),
    mobileNumber: input.mobileNumber.trim(),
    email: input.email.trim(),
    preferredDoctor: input.preferredDoctor.trim(),
    preferredDate: input.preferredDate.trim(),
    preferredTime: input.preferredTime.trim(),
    consultationType: input.consultationType.trim(),
    notes: input.notes?.trim() || undefined,
    // Appointments must never be marked confirmed until hospital staff approve them.
    status: 'Pending Staff Approval',
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    emailNotificationPrepared: true,
    whatsappHandoffReady: true,
  };

  db.appointments.unshift(record);
  saveStore(db);
  return record;
}

export function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): AppointmentEnquiry | null {
  const db = ensureStoreLoaded();
  const found = db.appointments.find((item) => item.id === id);
  if (!found) {
    return null;
  }
  found.status = status;
  found.updatedAt = new Date().toISOString();
  saveStore(db);
  return found;
}

export function listContacts(): ContactEnquiry[] {
  return ensureStoreLoaded().contacts;
}

export function createContactEnquiry(input: {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}): ContactEnquiry {
  const db = ensureStoreLoaded();
  const record: ContactEnquiry = {
    id: `msg-${Date.now()}`,
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    subject: input.subject.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };
  db.contacts.unshift(record);
  saveStore(db);
  return record;
}
