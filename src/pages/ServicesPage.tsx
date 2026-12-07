import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function ServicesPage() {
  const { content } = useHospitalData();
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'verified' | 'pending_review'>('all');

  const filtered = content.services.filter((srv) => {
    const matchesStatus =
      filterMode === 'all' ? true : srv.verificationStatus === filterMode;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      srv.title.toLowerCase().includes(q) ||
      srv.shortDescription.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Ophthalmology Services · {content.profile.name}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Eye Care Services &amp; Consultations
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            Browse our full spectrum of ophthalmic evaluations. Unverified services remain marked
            for administrator review until hospital availability and equipment details are confirmed.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search eye treatments or screenings..."
                aria-label="Search eye care services"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1677C8]"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-[#DCE8F2]">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  filterMode === 'all'
                    ? 'bg-[#1677C8] text-white'
                    : 'text-[#475569] hover:text-[#12304A]'
                }`}
              >
                All Services
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('verified')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  filterMode === 'verified'
                    ? 'bg-[#1677C8] text-white'
                    : 'text-[#475569] hover:text-[#12304A]'
                }`}
              >
                Verified
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('pending_review')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  filterMode === 'pending_review'
                    ? 'bg-[#1677C8] text-white'
                    : 'text-[#475569] hover:text-[#12304A]'
                }`}
              >
                Pending Review
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE8F2] bg-[#F3F8FC] p-10 text-center">
              <p className="text-base font-semibold text-[#12304A]">
                No matching eye care services found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilterMode('all');
                }}
                className="mt-3 text-sm font-semibold text-[#1677C8] hover:underline"
              >
                Show All 10 Services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between bg-white rounded-2xl border border-[#DCE8F2] p-6 hover:border-[#1677C8]/50 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#F3F8FC] text-[#1677C8] flex items-center justify-center shrink-0">
                        <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-medium text-[#64748B]">
                        {service.verificationStatus === 'verified'
                          ? 'Verified Service'
                          : 'Pending Admin Review'}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-[#12304A]">{service.title}</h2>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <p className="mt-3 text-xs text-[#64748B]">{service.availabilityNote}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EEF4FA] flex items-center justify-between">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3]"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                      className="text-xs font-semibold text-[#12304A] hover:text-[#1677C8]"
                    >
                      Book Check-Up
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
