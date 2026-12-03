import { Sparkles, ArrowRight } from 'lucide-react';
import { HERO_PILLS } from '../data/bakeryData';

export default function Hero({ onNavigate }) {
  return (
    <section className="animate-view w-full max-w-7xl mx-auto px-5 sm:px-8 h-full flex flex-col justify-center py-4">
      {/* Compact Centered Editorial Intro */}
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4E9D7] text-[#3B281E] text-[11px] font-medium mb-3 sm:mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A53]" />
          <span>Wild Levain &amp; French Butter Bakery</span>
        </div>

        <h1 className="font-['Fraunces'] text-3xl sm:text-5xl lg:text-[54px] font-semibold text-[#3B281E] leading-[1.08] mb-3">
          Hangat dari Oven,{' '}
          <span className="italic font-normal text-[#C85A53]">
            Lapisan Renyah
          </span>{' '}
          Setiap Pagi.
        </h1>

        <p className="text-xs sm:text-sm text-[#3B281E]/70 leading-relaxed max-w-lg mx-auto mb-5">
          Roti sourdough fermentasi 36 jam dan pastry mentega asli yang
          dipanggang dalam batch kecil sepanjang hari.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => onNavigate('box')}
            className="px-6 py-2.5 sm:py-3 rounded-full bg-[#3B281E] hover:bg-[#C85A53] text-[#FFF9F0] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
          >
            Rakit Kotak Pastry
          </button>
          <button
            onClick={() => onNavigate('oven')}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 sm:py-3 rounded-full bg-[#F4E9D7] hover:bg-[#ead9be] text-[#3B281E] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
          >
            <span>Jadwal Oven</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Organic Pill Frames sized cleanly for single viewport */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 max-w-5xl w-full mx-auto">
        {HERO_PILLS.map((pill, i) => (
          <div
            key={pill.id}
            onClick={() => onNavigate('oven')}
            className={`group flex flex-col items-center cursor-pointer ${
              i % 2 === 1 ? 'lg:mt-4' : ''
            }`}
          >
            <div className="w-full h-28 sm:h-48 lg:h-56 rounded-full overflow-hidden border-4 border-[#F4E9D7] group-hover:border-[#C85A53]/55 shadow-sm group-hover:shadow-xl bg-[#F4E9D7] transition-all duration-500 group-hover:-translate-y-2">
              <img
                src={pill.image}
                alt={pill.label}
                className="w-full h-full object-cover group-hover:scale-105 group-hover:rotate-1 transition-transform duration-700"
              />
            </div>
            <span className="mt-2.5 px-3.5 py-1 rounded-full bg-[#F4E9D7]/80 group-hover:bg-[#3B281E] text-[11px] font-medium text-[#3B281E] group-hover:text-[#FFF9F0] transition-colors duration-300">
              {pill.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
