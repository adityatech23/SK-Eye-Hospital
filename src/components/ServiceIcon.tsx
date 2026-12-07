import type { ServiceItem } from '../types/hospital.ts';

export function HospitalLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#1677C8" />
      <path
        d="M8.5 20C11.2 14.6 15.3 12 20 12C24.7 12 28.8 14.6 31.5 20C28.8 25.4 24.7 28 20 28C15.3 28 11.2 25.4 8.5 20Z"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="4.5" stroke="#48BFE3" strokeWidth="2" />
      <circle cx="20" cy="20" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}

export function DoctorPortraitPlaceholder({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F8FC] via-[#E8F2FA] to-[#DCEAF6] text-[#12304A] ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 opacity-80"
        aria-hidden="true"
      >
        <circle cx="60" cy="44" r="18" stroke="#1677C8" strokeWidth="2.2" fill="#FFFFFF" />
        <path
          d="M28 100C28 82.3 42.3 68 60 68C77.7 68 92 82.3 92 100"
          stroke="#1677C8"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="#FFFFFF"
        />
        <path d="M54 68L60 80L66 68" stroke="#48BFE3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="mt-2 text-xs font-medium text-[#475569]">
        Doctor Photograph Placeholder
      </span>
    </div>
  );
}

export function ServiceIcon({
  iconKey,
  className = 'w-6 h-6',
}: {
  iconKey: ServiceItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'cataract':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M12 8.8v6.4M8.8 12h6.4" stroke="#48BFE3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'glaucoma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="12" r="3.5" stroke="#48BFE3" strokeWidth="1.75" />
          <path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'retina':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M6 12c2.2-1.8 4.2-1.8 6 0s3.8 1.8 6 0" stroke="#48BFE3" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="14.5" cy="9.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'general':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
    case 'pediatric':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="8" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <path d="M12 11.5h0M4 12H2.5M21.5 12H20" stroke="#48BFE3" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'lasik':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 12h6M14 12h6M12 4v6M12 14v6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3" stroke="#48BFE3" strokeWidth="1.75" />
        </svg>
      );
    case 'cornea':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 15c2.5-5 5.3-7.5 8-7.5S17.5 10 20 15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M6.5 17c1.8-2.8 3.6-4.2 5.5-4.2s3.7 1.4 5.5 4.2" stroke="#48BFE3" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'diabetic':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5C8.8 7.8 6.5 11.1 6.5 14a5.5 5.5 0 0 0 11 0c0-2.9-2.3-6.2-5.5-10.5Z" stroke="currentColor" strokeWidth="1.75" />
          <path d="M9.5 14.5h5M12 12v5" stroke="#48BFE3" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'dryeye':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M2 12s3.6-5.5 10-5.5S22 12 22 12s-3.6 5.5-10 5.5S2 12 2 12Z" stroke="currentColor" strokeWidth="1.75" />
          <path d="M16.5 16.5c0 1.4 1 2.5 2.2 2.5s2.3-1.1 2.3-2.5c0-1.2-2.2-3.5-2.2-3.5s-2.3 2.3-2.3 3.5Z" fill="#48BFE3" />
        </svg>
      );
    case 'contactlens':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 14.5C6.2 9.5 9 7 12 7s5.8 2.5 7.5 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <ellipse cx="12" cy="15" rx="7.5" ry="2.6" stroke="#48BFE3" strokeWidth="1.75" />
        </svg>
      );
  }
}
