import { Quote } from 'lucide-react';
import { TestimonialSlider } from '../components/TestimonialSlider.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function TestimonialsPage() {
  const { content } = useHospitalData();

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Demonstration Placeholder Reviews · Not Genuine Published Feedback
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Patient Testimonials
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            All reviews displayed below are placeholder demonstrations only. Genuine patient
            testimonials must only be published after obtaining patient consent and administrator
            verification.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <TestimonialSlider />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.testimonials.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#DCE8F2] bg-[#F3F8FC]/50 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Quote className="w-5 h-5 text-[#48BFE3]" aria-hidden="true" />
                    <span className="text-[11px] font-medium text-[#1677C8]">
                      {item.isPlaceholderDemo ? 'Placeholder Demo Only' : 'Verified Feedback'}
                    </span>
                  </div>
                  <p className="text-sm text-[#12304A] leading-relaxed">“{item.quote}”</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE8F2] text-xs space-y-0.5">
                  <p className="font-semibold text-[#12304A]">{item.patientLabel}</p>
                  <p className="text-[#475569]">{item.serviceCategory}</p>
                  <p className="text-[#64748B]">{item.visitLabel}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
            >
              Request an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
