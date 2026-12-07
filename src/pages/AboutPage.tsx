import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function AboutPage() {
  const { content } = useHospitalData();
  const { profile } = content;

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            About {profile.name} · Institutional Overview
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A] max-w-3xl">
            Dedicated to Thoughtful, Patient-Focused Eye Care
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
            {profile.about.introduction}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#12304A]">Healthcare Philosophy</h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">
                  {profile.about.philosophy}
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#12304A]">Patient-Focused Approach</h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">
                  {profile.about.patientApproach}
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#12304A]">Hospital Infrastructure</h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">
                  {profile.about.infrastructureOverview}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden border border-[#DCE8F2] aspect-[4/3]">
                <img
                  src="/src/assets/images/facility_waiting_lounge_1796645347361.jpg"
                  alt="Sample eye hospital waiting area designed for patient comfort"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-[#F3F8FC] border border-[#DCE8F2] p-6">
                  <h3 className="text-lg font-bold text-[#12304A]">Mission</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {profile.about.mission}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F3F8FC] border border-[#DCE8F2] p-6">
                  <h3 className="text-lg font-bold text-[#12304A]">Vision</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {profile.about.vision}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-2xl bg-[#F3F8FC] border border-[#DCE8F2] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1677C8]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Editable Content Readiness</span>
              </div>
              <p className="text-sm text-[#334155]">
                No unverified medical statistics, awards, or facility certifications are published on
                this page. Hospital administrators can update verified infrastructure and institutional
                history directly through Staff &amp; Content Review.
              </p>
            </div>
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
