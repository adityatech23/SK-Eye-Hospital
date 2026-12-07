import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { HospitalMap } from './HospitalMap.tsx';

export function ContactSection() {
  const { content } = useHospitalData();
  const { profile } = content;
  const cleanWa = profile.whatsappNumber.replace(/\D/g, '') || '910000000000';
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    `Hello ${profile.name}, I would like to enquire about hospital timings and consultations.`
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DCE8F2] p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#1677C8]">
              Hospital Contact Details · Editable Placeholder Info
            </p>
            <h3 className="text-2xl font-bold text-[#12304A] mt-1">
              Visit or Reach {profile.name}
            </h3>
          </div>

          <div className="space-y-4 text-sm text-[#334155]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1677C8] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#12304A]">Hospital Address</p>
                <p className="mt-0.5 text-[#475569]">{profile.address}</p>
                <p className="text-[#475569]">{profile.cityStateZip}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#1677C8] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#12304A]">Contact Number</p>
                <a
                  href={profile.phoneHref}
                  className="mt-0.5 inline-block text-[#1677C8] font-medium hover:underline tabular-nums"
                >
                  {profile.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#1677C8] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#12304A]">Email Address</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 inline-block text-[#1677C8] font-medium hover:underline break-all"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1677C8] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#12304A]">Hospital Timings</p>
                <p className="mt-0.5 text-[#475569]">{profile.timings.weekdays}</p>
                <p className="text-[#475569]">{profile.timings.saturday}</p>
                <p className="text-[#475569]">{profile.timings.sunday}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E2ECF5] flex flex-wrap gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
          <a
            href={profile.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#DCE8F2] text-[#12304A] hover:bg-[#F3F8FC] text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4 text-[#1677C8]" />
            Call Reception
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">
        <HospitalMap className="h-full" />
      </div>
    </div>
  );
}
