import { ArrowRight, Calendar, ChevronRight, Eye, ShieldCheck } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm.tsx';
import { ContactSection } from '../components/ContactSection.tsx';
import { DoctorPortraitPlaceholder, ServiceIcon } from '../components/ServiceIcon.tsx';
import { TestimonialSlider } from '../components/TestimonialSlider.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function HomePage() {
  const { content } = useHospitalData();

  return (
    <div>
      {/* B. Hero Section */}
      <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#E2ECF5]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-semibold text-[#1677C8] tracking-wide mb-3">
                {content.profile.name} · Ophthalmology &amp; Vision Care
              </p>
              <h1 className="text-[clamp(2.25rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-tight text-[#12304A]">
                See the World Clearly. Experience Better Eye Care.
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#334155] max-w-xl">
                Your vision deserves expert attention. Discover patient-focused eye care,
                professional guidance and modern diagnostic facilities at SK Eye Hospital.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677C8]"
                >
                  <Calendar className="w-4 h-4" />
                  Book an Appointment
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#CBD5E1] hover:border-[#1677C8] hover:bg-[#F3F8FC] text-[#12304A] text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4 text-[#1677C8]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#DCE8F2] bg-gradient-to-br from-[#F3F8FC] to-[#DCEAF6]">
                <img
                  src="/src/assets/images/hero_eye_examination_1796645348566.jpg"
                  alt="Ophthalmologist conducting a slit-lamp eye examination with a patient at SK Eye Hospital"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12304A]/85 via-[#12304A]/40 to-transparent p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#E2ECF5]">
                    Representative Clinical Setting · Attentive Slit-Lamp Evaluation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Care Pathway Strip */}
          <div className="mt-10 pt-8 border-t border-[#E2ECF5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1677C8] tabular-nums">01. Consultation Request</p>
              <p className="text-sm font-semibold text-[#12304A]">Online Enquiry &amp; Staff Review</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Submit your preferred date and consultation type; our team confirms availability directly.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1677C8] tabular-nums">02. Clinical Evaluation</p>
              <p className="text-sm font-semibold text-[#12304A]">Structured Vision Screening</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Guided refraction, slit-lamp inspection, and ocular pressure checks tailored to your visit.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1677C8] tabular-nums">03. Doctor Guidance</p>
              <p className="text-sm font-semibold text-[#12304A]">Clear Findings &amp; Options</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Every diagnosis and care option is explained in plain language with time for questions.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1677C8] tabular-nums">04. Follow-Up Care</p>
              <p className="text-sm font-semibold text-[#12304A]">Ongoing Vision Support</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Coordinated screening intervals and accessible reception support via phone or WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. About Hospital Section */}
      <section className="bg-[#F3F8FC] py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#DCE8F2] bg-white">
                <img
                  src="/src/assets/images/facility_reception_area_1796645345866.jpg"
                  alt="Modern eye hospital reception desk and welcoming patient lounge"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
                  About {content.profile.name}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
                  Patient-Focused Ophthalmology Built on Clarity &amp; Trust
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#334155]">
                  {content.profile.about.introduction}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="bg-white rounded-xl border border-[#DCE8F2] p-5">
                  <h3 className="text-base font-bold text-[#12304A]">Our Mission</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {content.profile.about.mission}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-[#DCE8F2] p-5">
                  <h3 className="text-base font-bold text-[#12304A]">Our Vision</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {content.profile.about.vision}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#334155]">
                <p>
                  <strong className="text-[#12304A]">Healthcare Philosophy:</strong>{' '}
                  {content.profile.about.philosophy}
                </p>
                <p>
                  <strong className="text-[#12304A]">Hospital Infrastructure:</strong>{' '}
                  {content.profile.about.infrastructureOverview}
                </p>
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3] transition-colors"
                >
                  Read More About Our Institution
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Medical Services Section */}
      <section id="services" className="bg-white py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
                Ophthalmology Specialties
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
                Comprehensive Eye Care Services
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Explore specialized eye-care consultations. Services awaiting final confirmation by
                hospital leadership are clearly marked for administrator review.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3] whitespace-nowrap shrink-0"
            >
              View All Services
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between bg-white rounded-2xl border border-[#DCE8F2] p-6 hover:border-[#1677C8]/50 hover:shadow-[0_8px_28px_rgba(22,119,200,0.08)] transition-all duration-150"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F3F8FC] text-[#1677C8] flex items-center justify-center shrink-0">
                      <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-medium text-[#64748B] text-right">
                      {service.verificationStatus === 'verified'
                        ? 'Verified Hospital Service'
                        : 'Pending Admin Review'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#12304A]">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EEF4FA] flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-medium text-[#475569] hover:text-[#12304A] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Our Doctors Section */}
      <section className="bg-[#F3F8FC] py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
                Ophthalmology Team · Editable Placeholders
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
                Our Eye Specialists
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Doctor profiles below use clearly labelled placeholders until verified credentials,
                photographs, and consultation schedules are entered by hospital staff.
              </p>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3] whitespace-nowrap shrink-0"
            >
              View Doctor Directory
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.doctors.map((doctor) => (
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
                    <div className="text-xs font-medium text-[#1677C8]">
                      {doctor.isPlaceholder
                        ? 'Editable Placeholder Profile'
                        : 'Verified Specialist'}
                    </div>
                    <h3 className="text-lg font-bold text-[#12304A]">{doctor.name}</h3>

                    <dl className="space-y-2 text-sm text-[#475569]">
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
                        <dt className="text-xs font-semibold text-[#12304A]">
                          Consultation Availability
                        </dt>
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
                    Request Appointment
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. Why Choose Us Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
              Patient Care Commitments
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
              Why Patients Choose {content.profile.name}
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Six foundational standards guiding every patient interaction and eye-care consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.whyChooseUs.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#DCE8F2] bg-[#F3F8FC]/60 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-[#1677C8] tabular-nums">
                      {item.number}.
                    </span>
                    <ShieldCheck className="w-5 h-5 text-[#48BFE3]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#12304A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Hospital Facilities Section */}
      <section className="bg-[#F3F8FC] py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
                Hospital Spaces &amp; Clinical Environment
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
                Hospital Facilities
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Representative hospital photography shown below is ready to be replaced with actual
                photographs of {content.profile.name}.
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <Link
                to="/facilities"
                className="text-sm font-semibold text-[#1677C8] hover:text-[#125FA3]"
              >
                Facility Details
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3]"
              >
                Photo Gallery
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.facilities.map((facility) => (
              <article
                key={facility.id}
                className="bg-white rounded-2xl border border-[#DCE8F2] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F2FA]">
                  <img
                    src={facility.imageUrl}
                    alt={facility.altText}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#1677C8]">
                      {facility.category} · {facility.isSampleImagery ? 'Sample Imagery' : 'Verified Photo'}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#12304A]">{facility.title}</h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#EEF4FA] text-xs text-[#64748B]">
                    {facility.availabilityNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Patient Testimonials Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
                Patient Feedback Showcase · Demonstration Only
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
                Patient Testimonials
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677C8] hover:text-[#125FA3] whitespace-nowrap shrink-0"
            >
              View All Reviews
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* I. Appointment Booking Section */}
      <section id="book-appointment" className="bg-[#F3F8FC] py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
                Schedule a Visit
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#12304A]">
                Request an Eye Care Appointment
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Share your preferred doctor, consultation type, and date. Our coordination team
                reviews every request before confirming your appointment slot.
              </p>
              <div className="bg-white rounded-2xl border border-[#DCE8F2] p-5 space-y-3 text-sm text-[#475569]">
                <div className="flex items-center gap-2 text-[#12304A] font-semibold">
                  <Eye className="w-4 h-4 text-[#1677C8]" />
                  <span>Preparing for Your Eye Check-Up</span>
                </div>
                <p>Carry your current spectacles, contact lens details, and any recent eye reports.</p>
                <p>Dilated retinal or diabetic checks may temporarily blur near vision for a few hours.</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <AppointmentForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* J. Contact Section */}
      <section id="contact" className="bg-white py-16 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#1677C8] tracking-wide">
              Directions &amp; Reception Desk
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#12304A]">
              Location, Timings &amp; Contact
            </h2>
          </div>

          <ContactSection />
        </div>
      </section>
    </div>
  );
}
