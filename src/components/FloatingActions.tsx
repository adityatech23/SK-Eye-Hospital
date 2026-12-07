import { MessageCircle, Phone } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';

export function FloatingActions() {
  const { content } = useHospitalData();
  const cleanWa = content.profile.whatsappNumber.replace(/\D/g, '') || '910000000000';
  const waText = encodeURIComponent(
    `Hello ${content.profile.name}, I would like to enquire about an eye care appointment.`
  );
  const waHref = `https://wa.me/${cleanWa}?text=${waText}`;

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5">
      <a
        href={content.profile.phoneHref}
        aria-label={`Call ${content.profile.name}`}
        title={`Call ${content.profile.phoneDisplay}`}
        className="md:hidden inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#12304A] hover:bg-[#1677C8] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677C8]"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${content.profile.name} on WhatsApp`}
        title="WhatsApp Enquiry"
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1677C8] hover:bg-[#125FA3] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677C8]"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
