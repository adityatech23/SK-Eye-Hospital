import React, { useEffect, useState } from 'react';
import { Check, RefreshCw, Save, ShieldAlert } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import type {
  AppointmentEnquiry,
  AppointmentStatus,
  HospitalContentState,
} from '../types/hospital.ts';

export function AdminReviewPage() {
  const { content, integrations, saveContent, resetContent, isSaving } = useHospitalData();
  const [draft, setDraft] = useState<HospitalContentState>(content);
  const [appointments, setAppointments] = useState<AppointmentEnquiry[]>([]);
  const [activeTab, setActiveTab] = useState<'appointments' | 'hospital' | 'services' | 'doctors'>(
    'appointments'
  );
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const loadAppointments = async () => {
    try {
      const res = await fetch('/api/appointments');
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.appointments || []);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    void loadAppointments();
  }, []);

  const handleStatusChange = async (id: string, status: AppointmentStatus) => {
    const res = await fetch(`/api/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      void loadAppointments();
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await saveContent(draft);
    if (ok) {
      setSaveBanner('Hospital content saved and live across all pages.');
      setTimeout(() => setSaveBanner(null), 4000);
    }
  };

  return (
    <div>
      <section className="bg-[#F3F8FC] py-12 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Administrator Workspace · Editable Content &amp; Appointment Approvals
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
            Hospital Staff &amp; Content Review
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Review submitted appointment enquiries, approve slots, verify services, and replace
            placeholder hospital details with verified information.
          </p>

          {/* Integration Configuration Checklist */}
          {integrations && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-white rounded-xl border border-[#DCE8F2] p-3.5">
                <p className="font-semibold text-[#12304A]">Google Maps API</p>
                <p className="mt-1 text-[#475569]">
                  {integrations.googleMapsConfigured
                    ? 'Configured via VITE_GOOGLE_MAPS_API_KEY'
                    : 'Pending API key'}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[#DCE8F2] p-3.5">
                <p className="font-semibold text-[#12304A]">WhatsApp Handoff</p>
                <p className="mt-1 text-[#475569]">
                  {integrations.whatsappIntegration === 'configured'
                    ? 'Hospital WhatsApp number active'
                    : 'Needs verified hospital WhatsApp number'}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[#DCE8F2] p-3.5">
                <p className="font-semibold text-[#12304A]">Email Notifications</p>
                <p className="mt-1 text-[#475569]">
                  {integrations.emailWebhookConfigured
                    ? 'EMAIL_WEBHOOK_URL connected'
                    : 'Needs EMAIL_WEBHOOK_URL / SMTP config'}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[#DCE8F2] p-3.5">
                <p className="font-semibold text-[#12304A]">Backend Persistence</p>
                <p className="mt-1 text-[#475569]">
                  Database-ready REST store (optional APPOINTMENT_WEBHOOK_URL)
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-1.5 p-1.5 bg-white rounded-xl border border-[#DCE8F2] w-fit">
            {(
              [
                ['appointments', `Appointment Enquiries (${appointments.length})`],
                ['hospital', 'Hospital Details & Map'],
                ['services', 'Verify Services (10)'],
                ['doctors', 'Edit Doctor Profiles'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === key
                    ? 'bg-[#1677C8] text-white'
                    : 'text-[#475569] hover:text-[#12304A] hover:bg-[#F3F8FC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          {saveBanner && (
            <div className="mb-6 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
              <Check className="w-4 h-4 shrink-0" />
              <span>{saveBanner}</span>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#12304A]">
                  Submitted Appointment Enquiries
                </h2>
                <button
                  type="button"
                  onClick={loadAppointments}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE8F2] text-xs font-semibold text-[#12304A] hover:bg-[#F3F8FC]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh
                </button>
              </div>

              {appointments.length === 0 ? (
                <div className="rounded-2xl border border-[#DCE8F2] bg-[#F3F8FC] p-10 text-center text-sm text-[#475569]">
                  No appointment enquiries submitted yet. Submit one from the Appointment Booking
                  section to test staff approval workflow.
                </div>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="rounded-2xl border border-[#DCE8F2] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-[#1677C8] tabular-nums">
                            {appt.referenceCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#12304A]">{appt.status}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#64748B] tabular-nums">
                            {appt.preferredDate} ({appt.preferredTime})
                          </span>
                        </div>
                        <p className="text-base font-bold text-[#12304A]">
                          {appt.patientName} — {appt.consultationType}
                        </p>
                        <p className="text-xs text-[#475569]">
                          Doctor: {appt.preferredDoctor} · Mobile: {appt.mobileNumber} · Email:{' '}
                          {appt.email}
                        </p>
                        {appt.notes && (
                          <p className="text-xs text-[#64748B]">Notes: {appt.notes}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {(
                          [
                            'Pending Staff Approval',
                            'Confirmed by Staff',
                            'Reschedule Requested',
                            'Cancelled',
                          ] as AppointmentStatus[]
                        ).map((statusOption) => (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() => handleStatusChange(appt.id, statusOption)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              appt.status === statusOption
                                ? 'bg-[#1677C8] border-[#1677C8] text-white'
                                : 'bg-white border-[#DCE8F2] text-[#334155] hover:bg-[#F3F8FC]'
                            }`}
                          >
                            {statusOption}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab !== 'appointments' && (
            <form onSubmit={handleSave} className="space-y-8">
              {activeTab === 'hospital' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#12304A] mb-1">
                      Hospital Address
                    </label>
                    <input
                      type="text"
                      value={draft.profile.address}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: { ...draft.profile, address: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#12304A] mb-1">
                      City / State / Postal Code
                    </label>
                    <input
                      type="text"
                      value={draft.profile.cityStateZip}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: { ...draft.profile, cityStateZip: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#12304A] mb-1">
                      Contact Phone Display
                    </label>
                    <input
                      type="text"
                      value={draft.profile.phoneDisplay}
                      onChange={(e) => {
                        const val = e.target.value;
                        const digits = val.replace(/\D/g, '');
                        setDraft({
                          ...draft,
                          profile: {
                            ...draft.profile,
                            phoneDisplay: val,
                            phoneHref: digits ? `tel:+${digits}` : draft.profile.phoneHref,
                          },
                        });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#12304A] mb-1">
                      WhatsApp Number (digits with country code)
                    </label>
                    <input
                      type="text"
                      value={draft.profile.whatsappNumber}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: { ...draft.profile, whatsappNumber: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#12304A] mb-1">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={draft.profile.email}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: { ...draft.profile, email: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-[#12304A] mb-1">
                        Map Latitude
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={draft.profile.mapCoordinates.lat}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            profile: {
                              ...draft.profile,
                              mapCoordinates: {
                                ...draft.profile.mapCoordinates,
                                lat: parseFloat(e.target.value) || 0,
                                isPlaceholderLocation: false,
                              },
                            },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#12304A] mb-1">
                        Map Longitude
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={draft.profile.mapCoordinates.lng}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            profile: {
                              ...draft.profile,
                              mapCoordinates: {
                                ...draft.profile.mapCoordinates,
                                lng: parseFloat(e.target.value) || 0,
                                isPlaceholderLocation: false,
                              },
                            },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#12304A] mb-1">
                      Hospital Infrastructure Overview
                    </label>
                    <textarea
                      rows={3}
                      value={draft.profile.about.infrastructureOverview}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          profile: {
                            ...draft.profile,
                            about: {
                              ...draft.profile.about,
                              infrastructureOverview: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-[#475569]">
                    <ShieldAlert className="w-4 h-4 text-[#1677C8]" />
                    <span>
                      Mark each service as verified once equipment, specialist availability, and
                      service copy are approved.
                    </span>
                  </div>
                  {draft.services.map((srv, index) => (
                    <div
                      key={srv.id}
                      className="rounded-xl border border-[#DCE8F2] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                    >
                      <div className="md:col-span-4 space-y-2">
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[index] = { ...srv, title: e.target.value };
                            setDraft({ ...draft, services: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm font-semibold"
                        />
                        <select
                          value={srv.verificationStatus}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[index] = {
                              ...srv,
                              verificationStatus: e.target.value as 'pending_review' | 'verified',
                            };
                            setDraft({ ...draft, services: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs"
                        >
                          <option value="pending_review">Pending Administrator Review</option>
                          <option value="verified">Verified Hospital Service</option>
                        </select>
                      </div>
                      <div className="md:col-span-8 space-y-2">
                        <textarea
                          rows={2}
                          value={srv.shortDescription}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[index] = { ...srv, shortDescription: e.target.value };
                            setDraft({ ...draft, services: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm"
                        />
                        <input
                          type="text"
                          value={srv.availabilityNote}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[index] = { ...srv, availabilityNote: e.target.value };
                            setDraft({ ...draft, services: updated });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs text-[#475569]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'doctors' && (
                <div className="space-y-5">
                  {draft.doctors.map((doc, idx) => (
                    <div
                      key={doc.id}
                      className="rounded-xl border border-[#DCE8F2] p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-[#12304A] mb-1">
                          Doctor Full Name
                        </label>
                        <input
                          type="text"
                          value={doc.name}
                          onChange={(e) => {
                            const next = [...draft.doctors];
                            next[idx] = { ...doc, name: e.target.value, isPlaceholder: false };
                            setDraft({ ...draft, doctors: next });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#12304A] mb-1">
                          Qualifications
                        </label>
                        <input
                          type="text"
                          value={doc.qualifications}
                          onChange={(e) => {
                            const next = [...draft.doctors];
                            next[idx] = { ...doc, qualifications: e.target.value };
                            setDraft({ ...draft, doctors: next });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#12304A] mb-1">
                          Specialization
                        </label>
                        <input
                          type="text"
                          value={doc.specialization}
                          onChange={(e) => {
                            const next = [...draft.doctors];
                            next[idx] = { ...doc, specialization: e.target.value };
                            setDraft({ ...draft, doctors: next });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#12304A] mb-1">
                          Experience &amp; Availability
                        </label>
                        <input
                          type="text"
                          value={doc.availability}
                          onChange={(e) => {
                            const next = [...draft.doctors];
                            next[idx] = { ...doc, availability: e.target.value };
                            setDraft({ ...draft, doctors: next });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2ECF5]">
                <button
                  type="button"
                  onClick={() => resetContent()}
                  className="px-4 py-2.5 rounded-lg border border-[#CBD5E1] text-xs font-semibold text-[#475569] hover:bg-[#F3F8FC]"
                >
                  Restore Default Placeholders
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] disabled:opacity-60 text-white text-sm font-semibold"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Saving...' : 'Save Hospital Content'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
