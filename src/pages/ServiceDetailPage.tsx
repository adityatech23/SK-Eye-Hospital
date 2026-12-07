import { ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { content } = useHospitalData();
  const service = content.services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="bg-white py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-[#12304A]">Service Page Not Found</h1>
          <p className="mt-2 text-base text-[#475569]">
            The requested eye care service could not be located.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677C8] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to All Services
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1677C8] hover:underline mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            All Eye Care Services
          </Link>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-[#DCE8F2] text-[#1677C8] flex items-center justify-center shrink-0">
              <ServiceIcon iconKey={service.iconKey} className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1677C8]">
                {service.verificationStatus === 'verified'
                  ? 'Verified Hospital Service'
                  : 'Pending Administrator Review · Editable Service Profile'}
              </p>
              <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#12304A]">
                {service.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-[#12304A]">Consultation Overview</h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">{service.overview}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#12304A]">
                  What to Expect During Evaluation
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.evaluationSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-[#DCE8F2] bg-[#F3F8FC]/60 p-4 text-sm text-[#12304A]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#1677C8] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#12304A]">Who Should Seek Assessment</h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">
                  {service.whoShouldConsult}
                </p>
              </div>

              {service.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#12304A]">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-4 space-y-4">
                    {service.faqs.map((faq, idx) => (
                      <div key={idx} className="rounded-xl border border-[#DCE8F2] p-5">
                        <h3 className="text-base font-bold text-[#12304A]">{faq.question}</h3>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-[#F3F8FC] border border-[#DCE8F2] p-6 space-y-4">
                <h3 className="text-lg font-bold text-[#12304A]">
                  Request a {service.title} Consultation
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Submit an appointment enquiry and our hospital team will confirm specialist
                  availability.
                </p>
                <p className="text-xs text-[#64748B]">{service.availabilityNote}</p>
                <Link
                  to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center w-full gap-2 px-5 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </Link>
              </div>

              <div className="rounded-2xl border border-[#DCE8F2] p-6 space-y-3">
                <h3 className="text-base font-bold text-[#12304A]">Diagnostic &amp; Clinical Notes</h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {service.diagnosticNotes}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
