import { useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import { DoctorPortraitPlaceholder } from '../components/ServiceIcon.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function DoctorsPage() {
  const { content } = useHospitalData();
  const [query, setQuery] = useState('');

  const filtered = content.doctors.filter((doc) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      doc.name.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Medical Team Directory · Editable Placeholder Profiles
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Our Doctors &amp; Eye Specialists
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            Doctor names, qualifications, experience, and schedules below are structured as clearly
            labelled editable placeholders until verified profiles are provided by {content.profile.name}.
          </p>

          <div className="mt-7 max-w-md relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by specialization or doctor profile..."
              aria-label="Filter doctor profiles"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1677C8]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE8F2] bg-[#F3F8FC] p-10 text-center">
              <p className="text-base font-semibold text-[#12304A]">
                No doctor profiles match “{query}”.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 text-sm font-semibold text-[#1677C8] hover:underline"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((doctor) => (
                <article
                  key={doctor.id}
                  className="bg-white rounded-2xl border border-[#DCE8F2] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E2ECF5]">
                      {doctor.photoUrl ? (
                        <img
                          src={doctor.photoUrl}
                          alt={doctor.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <DoctorPortraitPlaceholder className="w-full h-full" />
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <p className="text-xs font-medium text-[#1677C8]">
                        {doctor.isPlaceholder
                          ? 'Placeholder Profile — Pending Hospital Update'
                          : 'Verified Ophthalmologist'}
                      </p>
                      <h2 className="text-xl font-bold text-[#12304A]">{doctor.name}</h2>
                      <p className="text-sm text-[#475569] leading-relaxed">{doctor.bio}</p>

                      <dl className="pt-2 space-y-2 text-sm text-[#334155] border-t border-[#EEF4FA]">
                        <div>
                          <dt className="text-xs font-semibold text-[#12304A]">Qualifications</dt>
                          <dd>{doctor.qualifications}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#12304A]">Specialization</dt>
                          <dd>{doctor.specialization}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#12304A]">Experience</dt>
                          <dd>{doctor.experience}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#12304A]">Availability</dt>
                          <dd>{doctor.availability}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
                      className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      Book Appointment
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
