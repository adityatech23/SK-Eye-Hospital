import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext.tsx';
import { HospitalLogoMark } from './ServiceIcon.tsx';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Services', to: '/services' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2ECF5]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1677C8] rounded-md"
        >
          <HospitalLogoMark className="w-8 h-8 shrink-0" />
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#12304A] whitespace-nowrap">
            SK Eye Hospital
          </span>
        </Link>

        {/* Zone 2: Primary Text Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#334155]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#1677C8] font-semibold'
                    : 'text-[#334155] hover:text-[#1677C8]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#1677C8]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book-appointment"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677C8]"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE8F2] text-[#12304A] hover:bg-[#F3F8FC] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E2ECF5] bg-white px-4 sm:px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#F3F8FC] text-[#1677C8] font-semibold'
                      : 'text-[#334155] hover:bg-[#F3F8FC] hover:text-[#1677C8]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-[#E2ECF5]">
              <Link
                to="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 rounded-lg bg-[#1677C8] hover:bg-[#125FA3] text-white text-sm font-semibold transition-colors"
              >
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
