import { useHospitalData } from '../context/HospitalDataContext.tsx';
import { Link } from '../context/RouterContext.tsx';

export function PrivacyPolicyPage() {
  const { content } = useHospitalData();

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 border-b border-[#DCE8F2]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">Legal &amp; Patient Data Governance</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#64748B]">
            Template Privacy Notice for {content.profile.name} — Review with hospital legal counsel
            prior to final production launch.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#334155] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#12304A]">1. Information Collected via Website Forms</h2>
            <p className="mt-2">
              When you submit an appointment enquiry or contact form on the {content.profile.name}{' '}
              website, we collect your name, mobile number, email address, preferred doctor,
              preferred appointment date/time, consultation category, and optional brief notes
              solely to coordinate your appointment request.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">2. Medical Records Caution</h2>
            <p className="mt-2">
              Please do not submit detailed diagnostic reports, sensitive health records, or
              government identification numbers through public web enquiry forms. Clinical records
              are collected directly in person or through authorized hospital clinical channels.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">3. Google Maps Platform Integration</h2>
            <p className="mt-2">
              This website integrates Google Maps features to display the hospital’s clinic
              location. Use of Google Maps features is subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1677C8] underline"
              >
                Google Maps/Google Earth Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1677C8] underline"
              >
                Google Privacy Policy
              </a>
              . No patient medical records are transmitted to Google Maps services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">4. Contact for Privacy Questions</h2>
            <p className="mt-2">
              For corrections or deletion requests regarding submitted appointment enquiries, contact{' '}
              <a href={`mailto:${content.profile.email}`} className="text-[#1677C8] underline">
                {content.profile.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2ECF5]">
            <Link to="/contact" className="text-sm font-semibold text-[#1677C8] hover:underline">
              Contact Hospital Administration
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  const { content } = useHospitalData();

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 border-b border-[#DCE8F2]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">Website Governance</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-[#64748B]">
            Template Terms of Use for {content.profile.name} — Customize with verified institutional
            policies prior to production launch.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#334155] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#12304A]">1. Informational &amp; Educational Purpose</h2>
            <p className="mt-2">
              Content describing eye conditions, diagnostics, and services on the{' '}
              {content.profile.name} website is provided for general patient education only. It does
              not constitute medical advice, diagnosis, or a substitute for an in-person examination
              by a qualified ophthalmologist.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">2. Appointment Enquiries &amp; Confirmation</h2>
            <p className="mt-2">
              Submitting an online appointment enquiry does not guarantee or confirm an appointment
              slot. Every request remains pending until verified and approved by hospital reception
              staff based on clinician availability.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">3. Urgent Eye Emergencies</h2>
            <p className="mt-2">
              Do not rely on web forms or email enquiries for sudden vision loss, chemical eye
              exposure, severe eye pain, or trauma. Seek immediate in-person emergency ophthalmic
              care.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">4. Third-Party Mapping &amp; Messaging</h2>
            <p className="mt-2">
              Interactive map features are powered by Google Maps Platform and are governed by the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1677C8] underline"
              >
                Google Maps End User Additional Terms of Service
              </a>
              . WhatsApp links open external messaging governed by WhatsApp terms.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2ECF5]">
            <Link
              to="/book-appointment"
              className="text-sm font-semibold text-[#1677C8] hover:underline"
            >
              Proceed to Appointment Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
