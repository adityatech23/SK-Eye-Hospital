import { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';
import type { FacilityItem } from '../types/hospital.ts';

const CATEGORIES: Array<'All' | FacilityItem['category']> = [
  'All',
  'Patient Spaces',
  'Clinical Care',
  'Diagnostics',
  'Surgical Suite',
];

export function GalleryPage() {
  const { content } = useHospitalData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | FacilityItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<FacilityItem | null>(null);

  const items =
    selectedCategory === 'All'
      ? content.facilities
      : content.facilities.filter((f) => f.category === selectedCategory);

  return (
    <div>
      <section className="bg-[#F3F8FC] py-14 lg:py-20 border-b border-[#DCE8F2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#1677C8]">
            Photo Gallery · Sample Photography Ready for Replacement
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#12304A]">
            Hospital Photo Gallery
          </h1>
          <p className="mt-4 text-base text-[#475569] max-w-2xl leading-relaxed">
            Inspect representative environments for reception, waiting lounge, consultation suites,
            diagnostic equipment, and surgical care. Administrators can replace image URLs anytime.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-[#DCE8F2] w-fit">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1677C8] text-white'
                      : 'text-[#475569] hover:text-[#12304A] hover:bg-[#F3F8FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <figure
                key={item.id}
                className="group bg-white rounded-2xl border border-[#DCE8F2] overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F2FA] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677C8]"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/90 text-[#12304A] shadow-sm">
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="p-5">
                  <p className="text-xs font-medium text-[#1677C8]">
                    {item.category} · {item.isSampleImagery ? 'Sample Photo' : 'Hospital Photo'}
                  </p>
                  <h2 className="mt-1 text-base font-bold text-[#12304A]">{item.title}</h2>
                  <p className="mt-1.5 text-xs text-[#64748B]">{item.availabilityNote}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#12304A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2ECF5]">
              <div>
                <p className="text-xs font-medium text-[#1677C8]">{lightboxItem.category}</p>
                <h3 className="text-lg font-bold text-[#12304A]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DCE8F2] text-[#12304A] hover:bg-[#F3F8FC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden bg-[#F3F8FC]">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.altText}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[70vh] object-contain"
              />
            </div>
            <div className="px-5 py-4 text-sm text-[#475569]">
              <p>{lightboxItem.description}</p>
              <p className="mt-1 text-xs text-[#64748B]">{lightboxItem.availabilityNote}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
