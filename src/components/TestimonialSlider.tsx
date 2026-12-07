import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';

export function TestimonialSlider() {
  const { content } = useHospitalData();
  const items = content.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const current = items[activeIndex % items.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DCE8F2] p-6 sm:p-10 shadow-[0_6px_28px_rgba(18,48,74,0.05)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E2ECF5]">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#1677C8]">
          <span>Demonstration Placeholder Reviews</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#64748B]">
            Sample copy only — replace with verified patient feedback after approval
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DCE8F2] text-[#12304A] hover:bg-[#F3F8FC] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-[#475569] tabular-nums px-2">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DCE8F2] text-[#12304A] hover:bg-[#F3F8FC] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="py-8 max-w-3xl">
        <Quote className="w-8 h-8 text-[#48BFE3] mb-4" aria-hidden="true" />
        <blockquote className="text-lg sm:text-xl leading-relaxed text-[#12304A] font-medium">
          “{current.quote}”
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-semibold text-[#12304A]">{current.patientLabel}</span>
          <span aria-hidden="true" className="text-[#94A3B8]">·</span>
          <span className="text-[#1677C8] font-medium">{current.serviceCategory}</span>
          <span aria-hidden="true" className="text-[#94A3B8]">·</span>
          <span className="text-[#64748B]">{current.visitLabel}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View review ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-150 ${
              idx === activeIndex ? 'w-8 bg-[#1677C8]' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
