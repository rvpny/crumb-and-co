import { useState } from 'react';
import { Plus, X, Gift, CheckCircle2 } from 'lucide-react';
import { PASTRY_CHOICES } from '../data/bakeryData';

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function PastryBoxSection() {
  const [slots, setSlots] = useState([PASTRY_CHOICES[0], PASTRY_CHOICES[2]]);
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const addPastry = (item) => {
    if (slots.length >= 4) return;
    setConfirmed(false);
    setSlots((prev) => [...prev, item]);
  };

  const removeSlot = (index) => {
    setConfirmed(false);
    setSlots((prev) => prev.filter((_, idx) => idx !== index));
  };

  const total = slots.reduce((sum, item) => sum + item.price, 0);

  return (
    <section className="animate-view w-full max-w-6xl mx-auto px-4 sm:px-8 h-full flex flex-col justify-center py-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-6">
        <div>
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#E3ECD9] text-[#4B6B49] text-[10px] font-bold uppercase tracking-[0.18em] mb-1.5">
            Custom Gift Box
          </span>
          <h2 className="font-['Fraunces'] text-2xl sm:text-4xl font-semibold text-[#3B281E]">
            Rakit Kotak Kue (Isi 4)
          </h2>
        </div>
        <p className="text-xs text-[#3B281E]/65 max-w-xs hidden sm:block">
          Klik pastry di sebelah kiri untuk mengisi 4 slot kotak linen gratis
          pita.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Left: Compact Pastry Choices */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-2 sm:gap-3">
          {PASTRY_CHOICES.map((item) => {
            const full = slots.length >= 4;
            return (
              <div
                key={item.id}
                className={`${item.color} rounded-2xl sm:rounded-3xl p-2 sm:p-3.5 flex items-center gap-2 sm:gap-3 border border-[#3B281E]/10`}
              >
                <div className="w-9 h-9 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 bg-[#FFF9F0]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-['Fraunces'] text-xs sm:text-sm font-semibold text-[#3B281E] truncate">
                    {item.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-[#3B281E]/65 leading-snug line-clamp-2 mt-0.5">
                    {item.desc}
                  </p>
                  <div className="text-[11px] font-bold text-[#C85A53] mt-0.5">
                    {formatRp(item.price)}
                  </div>
                </div>

                <button
                  onClick={() => addPastry(item)}
                  disabled={full}
                  aria-label={`Tambah ${item.name}`}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    full
                      ? 'bg-[#3B281E]/15 text-[#3B281E]/35 cursor-not-allowed'
                      : 'bg-[#3B281E] hover:bg-[#C85A53] text-[#FFF9F0] cursor-pointer'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Visual 4-Slot Box */}
        <div className="lg:col-span-5 bg-[#3B281E] text-[#FFF9F0] rounded-3xl p-4 sm:p-6 shadow-lg flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#F4E9D7]" />
              <h3 className="font-['Fraunces'] text-lg font-semibold">
                Kotak Pastry Anda
              </h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF9F0]/15 text-[11px] font-semibold">
              {slots.length} / 4 Terisi
            </span>
          </div>

          {confirmed ? (
            <div className="py-6 text-center space-y-3 flex-1 flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#6D8C6B] text-[#FFF9F0] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-['Fraunces'] text-xl font-semibold">
                Pre-Order Kotak Tercatat!
              </h4>
              <p className="text-xs text-[#FFF9F0]/75 max-w-xs">
                Kotak isi {slots.length} pastry ({formatRp(total)}) siap
                dipanggang segar sesuai jadwal batch berikutnya.
              </p>
              <button
                onClick={() => setConfirmed(false)}
                className="px-5 py-2 rounded-full bg-[#F4E9D7] text-[#3B281E] text-xs font-bold cursor-pointer"
              >
                Rakit Kotak Lain
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mb-2.5 sm:mb-3">
                {[0, 1, 2, 3].map((idx) => {
                  const item = slots[idx];
                  return item ? (
                    <div
                      key={`${item.id}-${idx}`}
                      className="relative bg-[#FFF9F0] text-[#3B281E] rounded-2xl p-2 sm:p-2.5 flex flex-col justify-between min-h-[54px] sm:min-h-[82px]"
                    >
                      <button
                        onClick={() => removeSlot(idx)}
                        aria-label="Keluarkan dari kotak"
                        className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#F4E9D7] hover:bg-[#C85A53] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <span className="text-[9px] font-bold text-[#6D8C6B]">
                        Slot #{idx + 1}
                      </span>
                      <div className="font-['Fraunces'] text-xs font-semibold leading-tight pr-4 truncate">
                        {item.name}
                      </div>
                    </div>
                  ) : (
                    <div
                      key={`empty-${idx}`}
                      className="rounded-2xl border border-dashed border-[#FFF9F0]/25 p-2 flex items-center justify-center text-center min-h-[54px] sm:min-h-[82px] text-[#FFF9F0]/45 text-[11px]"
                    >
                      Slot #{idx + 1}
                    </div>
                  );
                })}
              </div>

              <input
                type="text"
                placeholder="Catatan kartu ucapan (opsional)..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3.5 py-2 rounded-2xl bg-[#FFF9F0]/10 border border-[#FFF9F0]/15 focus:border-[#F4E9D7] text-xs text-[#FFF9F0] placeholder:text-[#FFF9F0]/40 outline-none mb-3"
              />

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#FFF9F0]/15">
                <div>
                  <div className="text-[10px] text-[#FFF9F0]/65">
                    Total ({slots.length} item)
                  </div>
                  <div className="font-['Fraunces'] text-xl font-semibold text-[#F4E9D7]">
                    {formatRp(total)}
                  </div>
                </div>

                <button
                  onClick={() => slots.length > 0 && setConfirmed(true)}
                  disabled={slots.length === 0}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                    slots.length === 0
                      ? 'bg-[#FFF9F0]/15 text-[#FFF9F0]/40 cursor-not-allowed'
                      : 'bg-[#6D8C6B] hover:bg-[#C85A53] text-[#FFF9F0] cursor-pointer'
                  }`}
                >
                  Pesan Kotak
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
