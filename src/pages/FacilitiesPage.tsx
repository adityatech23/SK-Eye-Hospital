import { Calendar } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function FacilitiesPage() {
  const { content } = useHospitalData();

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Clinical Infrastructure · Replaceable Sample Imagery
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Hospital Facilities &amp; Patient Spaces
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            Explore our planned hospital zones—from reception and waiting lounges to diagnostic
            suites and treatment spaces. Sample images are marked for replacement with actual
            photographs of {content.profile.name}.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {content.facilities.map((facility, idx) => (
            <article
              key={facility.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-[#DCE8F2] overflow-hidden bg-white"
            >
              <div
                className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto min-h-[260px] bg-[#F3F8FC] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={facility.imageUrl}
                  alt={facility.altText}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                <p className="text-xs font-semibold text-[#1677C8]">
                  {facility.category} ·{' '}
                  {facility.isSampleImagery ? 'Sample Representative Photo' : 'Verified Photo'}
                </p>
                <h2 className="text-2xl font-bold text-[#12304A]">{facility.title}</h2>
                <p className="text-base text-[#334155] leading-relaxed">{facility.description}</p>
                <p className="text-xs text-[#64748B] pt-2 border-t border-[#EEF4FA]">
                  {facility.availabilityNote}
                </p>
                <div className="pt-2">
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule a Visit
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
