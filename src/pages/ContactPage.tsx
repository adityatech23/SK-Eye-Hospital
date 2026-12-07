import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { ContactSection } from '../components/ContactSection.tsx';
import { useHospitalData } from '../context/HospitalDataContext.tsx';

export function ContactPage() {
  const { content } = useHospitalData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid contact number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not send enquiry.');
        return;
      }
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error while sending message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Get in Touch · {content.profile.name}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Contact Us &amp; Hospital Directions
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            Reach out to our reception desk for directions, consultation hours, or general questions.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <ContactSection />

          <div className="max-w-3xl mx-auto bg-[#F3F8FC] rounded-2xl border border-[#DCE8F2] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#12304A]">Send a General Enquiry</h2>
            <p className="mt-1 text-sm text-[#475569]">
              For appointment scheduling with preferred date and time slots, please use the
              Appointment Booking form.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-white border border-[#DCE8F2] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#1677C8] font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Message Received by {content.profile.name}</span>
                </div>
                <p className="text-sm text-[#475569]">
                  Thank you for reaching out. Our reception team will respond during hospital
                  working hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-semibold text-[#1677C8] hover:underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-sm font-medium text-[#12304A] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-sm font-medium text-[#12304A] mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-sm font-medium text-[#12304A] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="block text-sm font-medium text-[#12304A] mb-1">
                      Subject
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-sm font-medium text-[#12304A] mb-1">
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#12304A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
