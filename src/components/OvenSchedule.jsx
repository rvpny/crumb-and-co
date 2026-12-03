import { useState } from 'react';
import { Flame, Clock, Check } from 'lucide-react';
import { OVEN_SCHEDULE } from '../data/bakeryData';

export default function OvenSchedule() {
  const [activeTime, setActiveTime] = useState(OVEN_SCHEDULE[0].id);
  const current =
    OVEN_SCHEDULE.find((s) => s.id === activeTime) || OVEN_SCHEDULE[0];

  return (
    <section className="animate-view w-full max-w-6xl mx-auto px-4 sm:px-8 h-full flex items-center justify-center py-3">
      <div className="w-full bg-[#F4E9D7] rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#3B281E]/10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF9F0] text-[#6D8C6B] text-[10px] font-bold uppercase tracking-[0.18em] mb-2">
              Fresh Bake Timeline
            </span>
            <h2 className="font-['Fraunces'] text-2xl sm:text-4xl font-semibold text-[#3B281E]">
              Jadwal Keluar Oven
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {OVEN_SCHEDULE.map((slot) => {
              const isSelected = slot.id === current.id;
              return (
                <button
                  key={slot.id}
                  onClick={() => setActiveTime(slot.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#3B281E] text-[#FFF9F0] shadow-sm'
                      : 'bg-[#FFF9F0] text-[#3B281E]/75 hover:text-[#3B281E]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-[#C85A53]" />
                  <span>{slot.time}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="h-28 sm:h-56 lg:h-64 rounded-2xl overflow-hidden bg-[#FFF9F0]">
              <img
                key={current.id}
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#6D8C6B] text-[#FFF9F0] text-xs font-semibold">
                {current.period} • {current.time} WIB
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9F0] text-[#C85A53] text-xs font-semibold">
                <Flame className="w-3.5 h-3.5" />
                {current.temp}
              </span>
            </div>

            <h3 className="font-['Fraunces'] text-2xl sm:text-3xl font-semibold text-[#3B281E]">
              {current.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#3B281E]/75 leading-relaxed">
              {current.desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              {current.items.map((bread) => (
                <div
                  key={bread}
                  className="flex items-start gap-2 p-2.5 rounded-2xl bg-[#FFF9F0] text-[11px] sm:text-xs font-medium text-[#3B281E]"
                >
                  <Check className="w-3.5 h-3.5 text-[#6D8C6B] shrink-0 mt-0.5" />
                  <span>{bread}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
