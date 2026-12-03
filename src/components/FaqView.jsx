import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { BAKERY_FAQS } from '../data/bakeryData';

export default function FaqView({ onNavigate }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="animate-view w-full max-w-4xl mx-auto px-4 sm:px-8 h-full flex flex-col justify-center py-3">
      <div className="text-center mb-5 sm:mb-7">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4E9D7] text-[#C85A53] text-[11px] font-bold uppercase tracking-[0.18em] mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Tanya Jawab</span>
        </span>
        <h2 className="font-['Fraunces'] text-2xl sm:text-4xl font-semibold text-[#3B281E]">
          Seputar Roti &amp; Pre-Order
        </h2>
      </div>

      <div className="space-y-2.5 sm:space-y-3">
        {BAKERY_FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl sm:rounded-3xl border transition-colors ${
                isOpen
                  ? 'bg-[#F4E9D7] border-[#3B281E]/15'
                  : 'bg-[#FFF9F0] border-[#3B281E]/10 hover:bg-[#F4E9D7]/50'
              }`}
            >
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-['Fraunces'] text-sm sm:text-lg font-semibold text-[#3B281E]">
                  {item.q}
                </span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen
                      ? 'bg-[#3B281E] text-[#FFF9F0] rotate-180'
                      : 'bg-[#F4E9D7] text-[#3B281E]'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-6 pb-4 text-xs sm:text-sm text-[#3B281E]/75 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex justify-center">
        <button
          onClick={() => onNavigate('store')}
          className="px-6 py-2.5 rounded-full bg-[#6D8C6B] hover:bg-[#3B281E] text-[#FFF9F0] text-xs font-semibold transition-colors cursor-pointer"
        >
          Masih Ada Pertanyaan? Lihat Kontak Toko
        </button>
      </div>
    </section>
  );
}
