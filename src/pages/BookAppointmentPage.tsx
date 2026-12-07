import { Calendar, Clock, Phone, ShieldCheck } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { useRouter } from '../context/RouterContext.tsx';

export function BookAppointmentPage() {
  const { content } = useHospitalData();
  const { getQueryParam } = useRouter();
  const initialDoctor = getQueryParam('doctor') || '';
  const initialService = getQueryParam('service') || '';

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Appointment Enquiry · Staff Approval Required
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Book an Eye Care Appointment
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            Complete the enquiry form below. All submitted requests remain in Pending Staff Approval
            status until {content.profile.name} reception confirms your consultation time.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <AppointmentForm initialDoctor={initialDoctor} initialService={initialService} />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-[#F3F8FC] border border-[#DCE8F2] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#12304A]">How Scheduling Works</h2>
                <ul className="space-y-3 text-sm text-[#475569]">
                  <li className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#1677C8] shrink-0 mt-0.5" />
                    <span>Choose your preferred specialist, consultation category, and date.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#1677C8] shrink-0 mt-0.5" />
                    <span>
                      Your request is logged with a unique reference number and reviewed by reception.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#1677C8] shrink-0 mt-0.5" />
                    <span>
                      Final slot confirmation is communicated via phone, email, or WhatsApp.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#DCE8F2] p-6 space-y-3">
                <h2 className="text-base font-bold text-[#12304A]">Hospital Timings &amp; Desk</h2>
                <p className="text-xs text-[#475569]">{content.profile.timings.weekdays}</p>
                <p className="text-xs text-[#475569]">{content.profile.timings.saturday}</p>
                <p className="text-xs text-[#64748B]">{content.profile.timings.emergencyNote}</p>
                <a
                  href={content.profile.phoneHref}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#1677C8] hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  {content.profile.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
