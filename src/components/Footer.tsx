import { Mail, MapPin, Phone } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';
import { HospitalLogoMark } from './ServiceIcon.tsx';

export function Footer() {
  const { content } = useHospitalData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#12304A] text-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Institutional Summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <HospitalLogoMark className="w-8 h-8" />
              <span className="font-[var(--font-display)] text-lg font-bold tracking-wide text-white">
                {content.profile.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#CBD5E1] tracking-[0.01em]">
              Dedicated to patient-focused eye care, attentive consultations, and structured
              ophthalmic evaluation.
            </p>
            <p className="text-xs leading-relaxed text-[#94A3B8]">
              Hospital verification note: Unverified clinic details, doctor profiles, and
              demonstration reviews are clearly marked for administrator confirmation.
            </p>
          </div>

          {/* Column 2: Institution Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Hospital Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/about" className="hover:text-[#48BFE3] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-[#48BFE3] transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#48BFE3] transition-colors">
                  Eye Care Services
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-[#48BFE3] transition-colors">
                  Hospital Facilities
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#48BFE3] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-[#48BFE3] transition-colors">
                  Patient Testimonials
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="hover:text-[#48BFE3] transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Eye Care Specialties */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Eye Care Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {content.services.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#48BFE3] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Timings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Contact &amp; Timings
            </h3>
            <div className="space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#48BFE3] shrink-0 mt-1" />
                <span>
                  {content.profile.address}, {content.profile.cityStateZip}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#48BFE3] shrink-0" />
                <a
                  href={content.profile.phoneHref}
                  className="hover:text-[#48BFE3] transition-colors tabular-nums"
                >
                  {content.profile.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#48BFE3] shrink-0" />
                <a
                  href={`mailto:${content.profile.email}`}
                  className="hover:text-[#48BFE3] transition-colors break-all"
                >
                  {content.profile.email}
                </a>
              </div>
              <div className="pt-2 text-xs text-[#94A3B8] space-y-1">
                <p>{content.profile.timings.weekdays}</p>
                <p>{content.profile.timings.saturday}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {currentYear} {content.profile.name}. All rights reserved. Medical information on
            this website is educational and does not replace an in-person clinical examination.
          </p>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/admin" className="hover:text-[#48BFE3] transition-colors">
              Staff &amp; Content Review
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
