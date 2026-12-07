import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MessageCircle, AlertCircle } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import type { AppointmentEnquiry } from '../types/hospital.ts';

const PREFERRED_TIME_SLOTS = [
  '09:30 AM – 10:30 AM',
  '11:00 AM – 12:30 PM',
  '02:30 PM – 04:00 PM',
  '04:30 PM – 06:00 PM',
];

interface FormErrors {
  patientName?: string;
  mobileNumber?: string;
  email?: string;
  preferredDoctor?: string;
  preferredDate?: string;
  preferredTime?: string;
  consultationType?: string;
}

export function AppointmentForm({
  initialDoctor = '',
  initialService = '',
  compact = false,
}: {
  initialDoctor?: string;
  initialService?: string;
  compact?: boolean;
}) {
  const { content, integrations } = useHospitalData();
  const todayStr = new Date().toISOString().split('T')[0];

  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDoctor, setPreferredDoctor] = useState(
    initialDoctor || 'Any Available Eye Specialist'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIME_SLOTS[0]);
  const [consultationType, setConsultationType] = useState(
    initialService || content.services[0]?.title || 'General Ophthalmology'
  );
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<AppointmentEnquiry | null>(null);

  useEffect(() => {
    if (initialDoctor) setPreferredDoctor(initialDoctor);
  }, [initialDoctor]);

  useEffect(() => {
    if (initialService) setConsultationType(initialService);
  }, [initialService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (patientName.trim().length < 2) {
      next.patientName = 'Please enter the patient’s full name.';
    }
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      next.mobileNumber = 'Please enter a valid 8–15 digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!preferredDoctor.trim()) {
      next.preferredDoctor = 'Please choose a doctor preference.';
    }
    if (!preferredDate) {
      next.preferredDate = 'Please select a preferred appointment date.';
    } else if (preferredDate < todayStr) {
      next.preferredDate = 'Please choose today or a future date.';
    }
    if (!preferredTime) {
      next.preferredTime = 'Please select a preferred time window.';
    }
    if (!consultationType) {
      next.consultationType = 'Please select a consultation type.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName,
          mobileNumber,
          email,
          preferredDoctor,
          preferredDate,
          preferredTime,
          consultationType,
          notes,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setSubmitError(data.error || 'Unable to submit your appointment enquiry right now.');
        return;
      }
      setSubmittedRecord(data.enquiry as AppointmentEnquiry);
    } catch {
      setSubmitError('Network error while submitting appointment request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setPatientName('');
    setMobileNumber('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
    setErrors({});
    setSubmitError(null);
  };

  if (submittedRecord) {
    const cleanWa = content.profile.whatsappNumber.replace(/\D/g, '') || '910000000000';
    const waSummary = encodeURIComponent(
      `Hello ${content.profile.name}, I submitted an appointment enquiry.\nReference: ${submittedRecord.referenceCode}\nPatient: ${submittedRecord.patientName}\nConsultation: ${submittedRecord.consultationType}\nPreferred Date: ${submittedRecord.preferredDate} (${submittedRecord.preferredTime})\nPreferred Doctor: ${submittedRecord.preferredDoctor}\nStatus: Pending Staff Approval`
    );

    return (
      <div className="bg-white rounded-2xl border border-[#DCE8F2] p-6 sm:p-8 shadow-[0_6px_28px_rgba(18,48,74,0.06)]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#1677C8] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-[#1677C8]">
              Enquiry Received · Reference {submittedRecord.referenceCode}
            </p>
            <h3 className="text-xl font-bold text-[#12304A] mt-1">
              Pending Hospital Staff Approval
            </h3>
            <p className="text-sm text-[#334155] mt-2 leading-relaxed">
              Thank you, {submittedRecord.patientName}. Your appointment request has been logged for{' '}
              <strong>{submittedRecord.consultationType}</strong> on{' '}
              <span className="tabular-nums">{submittedRecord.preferredDate}</span> (
              {submittedRecord.preferredTime}).
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-[#F3F8FC] border border-[#DCE8F2] p-4 text-sm text-[#334155] space-y-2">
          <p className="font-semibold text-[#12304A]">
            Important Confirmation Notice
          </p>
          <p>
            Your appointment is <strong>not confirmed yet</strong>. Our hospital coordinator will
            verify specialist availability and contact you via phone, WhatsApp, or email to
            confirm your slot.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#475569]">
          <div className="flex items-center gap-2 rounded-lg border border-[#E2ECF5] p-3">
            <Mail className="w-4 h-4 text-[#1677C8] shrink-0" />
            <span>
              Email Notification:{' '}
              {integrations?.emailWebhookConfigured
                ? 'Dispatched to coordinator'
                : 'Payload queued (SMTP/webhook configuration pending)'}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#E2ECF5] p-3">
            <MessageCircle className="w-4 h-4 text-[#1677C8] shrink-0" />
            <span>
              WhatsApp Desk:{' '}
              {integrations?.whatsappIntegration === 'configured'
                ? 'Active hospital number ready'
                : 'Handoff ready (hospital number placeholder)'}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${cleanWa}?text=${waSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Summary via WhatsApp
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-2.5 rounded-lg border border-[#DCE8F2] text-sm font-medium text-[#12304A] hover:bg-[#F3F8FC] transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-[#DCE8F2] p-6 sm:p-8 shadow-[0_6px_28px_rgba(18,48,74,0.06)] space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E2ECF5]">
        <div>
          <h3 className="text-xl font-bold text-[#12304A]">
            Appointment Enquiry Form
          </h3>
          <p className="text-sm text-[#475569] mt-0.5">
            Requests are reviewed and confirmed by hospital reception staff.
          </p>
        </div>
        <span className="text-xs font-medium text-[#1677C8]">
          Approval Required Before Confirmation
        </span>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="appt-name" className="block text-sm font-medium text-[#12304A] mb-1.5">
            Patient Name <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Enter patient's full name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm text-[#12304A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
          />
          {errors.patientName && (
            <p className="mt-1 text-xs text-red-600">{errors.patientName}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-mobile" className="block text-sm font-medium text-[#12304A] mb-1.5">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-mobile"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="e.g., +91 98XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm text-[#12304A] placeholder:text-[#94A3B8] tabular-nums focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-red-600">{errors.mobileNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-email" className="block text-sm font-medium text-[#12304A] mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="patient@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm text-[#12304A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="appt-type" className="block text-sm font-medium text-[#12304A] mb-1.5">
            Consultation Type <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-type"
            value={consultationType}
            onChange={(e) => setConsultationType(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A] focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
          >
            <option value="Comprehensive Eye Check-up">Comprehensive Eye Check-up</option>
            {content.services.map((srv) => (
              <option key={srv.id} value={srv.title}>
                {srv.title}
              </option>
            ))}
          </select>
          {errors.consultationType && (
            <p className="mt-1 text-xs text-red-600">{errors.consultationType}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-doctor" className="block text-sm font-medium text-[#12304A] mb-1.5">
            Preferred Doctor <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-doctor"
            value={preferredDoctor}
            onChange={(e) => setPreferredDoctor(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A] focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
          >
            <option value="Any Available Eye Specialist">
              Any Available Eye Specialist (Hospital Assigned)
            </option>
            {content.doctors.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name}
              </option>
            ))}
          </select>
          {errors.preferredDoctor && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDoctor}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-date" className="block text-sm font-medium text-[#12304A] mb-1.5">
            Preferred Date <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              id="appt-date"
              type="date"
              min={todayStr}
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm text-[#12304A] tabular-nums focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
            />
          </div>
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
          )}
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-[#12304A] mb-2">
          Preferred Time Window <span className="text-red-600">*</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {PREFERRED_TIME_SLOTS.map((slot) => {
            const active = preferredTime === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setPreferredTime(slot)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-medium tabular-nums transition-colors ${
                  active
                    ? 'bg-[#1677C8] border-[#1677C8] text-white'
                    : 'bg-[#F3F8FC] border-[#DCE8F2] text-[#12304A] hover:border-[#1677C8]'
                }`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{slot}</span>
              </button>
            );
          })}
        </div>
        {errors.preferredTime && (
          <p className="mt-1 text-xs text-red-600">{errors.preferredTime}</p>
        )}
      </div>

      <div>
        <label htmlFor="appt-notes" className="block text-sm font-medium text-[#12304A] mb-1.5">
          Brief Vision Concerns or Notes (Optional)
        </label>
        <textarea
          id="appt-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Mention symptoms, existing glasses, or accessibility needs (avoid sharing sensitive medical documents here)."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm text-[#12304A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1677C8] focus:ring-2 focus:ring-[#1677C8]/15"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#64748B] flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-[#1677C8] shrink-0" />
          <span>Appointments remain pending until approved by hospital staff.</span>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] disabled:opacity-60 text-white text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677C8]"
        >
          {isSubmitting ? 'Submitting Request...' : 'Submit Appointment Request'}
        </button>
      </div>
    </form>
  );
}
