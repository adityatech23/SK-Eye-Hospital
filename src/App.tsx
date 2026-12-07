import { useEffect, useState } from 'react';
import { FloatingActions } from './components/FloatingActions.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { HospitalDataProvider, useHospitalData } from './context/HospitalDataContext.tsx';
import { RouterProvider, updatePageSeo, useRouter } from './context/RouterContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { AdminReviewPage } from './pages/AdminReviewPage.tsx';
import { BookAppointmentPage } from './pages/BookAppointmentPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { DoctorsPage } from './pages/DoctorsPage.tsx';
import { FacilitiesPage } from './pages/FacilitiesPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { TestimonialsPage } from './pages/TestimonialsPage.tsx';

function AppShell() {
  const { pathname } = useRouter();
  const { content } = useHospitalData();
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    if (pathname === '/') {
      updatePageSeo({
        title: 'SK Eye Hospital – Comprehensive Eye Care & Ophthalmology',
        description:
          'Patient-focused eye care, specialist consultations, eye check-ups, cataract care, and modern diagnostic facilities at SK Eye Hospital.',
      });
    } else if (pathname === '/about') {
      updatePageSeo({
        title: 'About Us – SK Eye Hospital',
        description:
          'Learn about SK Eye Hospital’s mission, vision, healthcare philosophy, and patient-focused ophthalmology approach.',
      });
    } else if (pathname === '/doctors') {
      updatePageSeo({
        title: 'Our Doctors & Eye Specialists – SK Eye Hospital',
        description:
          'View eye specialist profiles, qualifications, and consultation availability at SK Eye Hospital.',
      });
    } else if (pathname === '/services') {
      updatePageSeo({
        title: 'Eye Care Services – SK Eye Hospital',
        description:
          'Explore eye treatments including Cataract Care, Glaucoma Management, Retina Care, Pediatric Eye Care, LASIK, and Diabetic Screening.',
      });
    } else if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const matched = content.services.find((s) => s.slug === slug);
      updatePageSeo({
        title: matched
          ? `${matched.title} – SK Eye Hospital`
          : 'Eye Care Service Details – SK Eye Hospital',
        description:
          matched?.shortDescription ||
          'Detailed ophthalmology consultation information at SK Eye Hospital.',
      });
    } else if (pathname === '/facilities') {
      updatePageSeo({
        title: 'Hospital Facilities – SK Eye Hospital',
        description:
          'Explore reception, waiting lounge, consultation rooms, diagnostic equipment, and treatment facilities at SK Eye Hospital.',
      });
    } else if (pathname === '/gallery') {
      updatePageSeo({
        title: 'Photo Gallery – SK Eye Hospital',
        description:
          'Browse clinical spaces and patient environments at SK Eye Hospital.',
      });
    } else if (pathname === '/testimonials') {
      updatePageSeo({
        title: 'Patient Testimonials – SK Eye Hospital',
        description:
          'Patient feedback showcase and demonstration reviews at SK Eye Hospital.',
      });
    } else if (pathname === '/book-appointment') {
      updatePageSeo({
        title: 'Book an Eye Check-up Appointment – SK Eye Hospital',
        description:
          'Submit an eye check-up or specialist consultation request online at SK Eye Hospital.',
      });
    } else if (pathname === '/contact') {
      updatePageSeo({
        title: 'Contact Us & Directions – SK Eye Hospital',
        description:
          'Find SK Eye Hospital’s address, contact number, timings, WhatsApp desk, and Google Maps directions.',
      });
    } else if (pathname === '/privacy-policy') {
      updatePageSeo({
        title: 'Privacy Policy – SK Eye Hospital',
        description: 'Patient enquiry privacy practices at SK Eye Hospital.',
      });
    } else if (pathname === '/terms-and-conditions') {
      updatePageSeo({
        title: 'Terms and Conditions – SK Eye Hospital',
        description: 'Website terms of use and appointment disclaimer for SK Eye Hospital.',
      });
    } else if (pathname === '/admin') {
      updatePageSeo({
        title: 'Staff & Content Review – SK Eye Hospital',
        description: 'Manage appointment approvals and hospital profile details.',
      });
    }
  }, [pathname, content.services]);

  const renderPage = () => {
    if (pathname === '/') return <HomePage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/doctors') return <DoctorsPage />;
    if (pathname === '/services') return <ServicesPage />;
    if (pathname.startsWith('/services/')) {
      return <ServiceDetailPage slug={pathname.replace('/services/', '')} />;
    }
    if (pathname === '/facilities') return <FacilitiesPage />;
    if (pathname === '/gallery') return <GalleryPage />;
    if (pathname === '/testimonials') return <TestimonialsPage />;
    if (pathname === '/book-appointment') return <BookAppointmentPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
    if (pathname === '/terms-and-conditions') return <TermsPage />;
    if (pathname === '/admin') return <AdminReviewPage />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <HospitalDataProvider>
        <AppShell />
      </HospitalDataProvider>
    </RouterProvider>
  );
}
