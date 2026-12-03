import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <section className="animate-view w-full max-w-6xl mx-auto px-4 sm:px-8 h-full flex items-center justify-center py-4">
      <div className="w-full bg-[#F4E9D7] text-[#3B281E] rounded-3xl overflow-hidden border border-[#3B281E]/10 shadow-sm">
        <div className="px-6 sm:px-10 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#3B281E]/10 items-center">
          <div className="md:col-span-5 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF9F0] text-[#C85A53] text-[10px] font-bold uppercase tracking-[0.18em]">
              Kunjungi Kami
            </span>
            <h2 className="font-['Fraunces'] text-3xl sm:text-4xl font-semibold text-[#3B281E]">
              Crumb &amp; Co. Bakery
            </h2>
            <p className="text-xs sm:text-sm text-[#3B281E]/75 leading-relaxed max-w-sm">
              Toko roti artisan berfokus pada fermentasi ragi alami 36 jam,
              mentega berkultur Normandia, dan gandum pilihan di kawasan Cipete.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onNavigate('box')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B281E] hover:bg-[#C85A53] text-[#FFF9F0] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Pre-Order Kotak Kue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate('oven')}
                className="px-5 py-2.5 rounded-full bg-[#FFF9F0] hover:bg-[#6D8C6B] hover:text-[#FFF9F0] text-[#3B281E] text-xs font-semibold transition-colors cursor-pointer"
              >
                Cek Jadwal Oven
              </button>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#FFF9F0] rounded-2xl p-5 space-y-2.5">
              <div className="text-xs uppercase tracking-[0.18em] text-[#C85A53] font-bold">
                Lokasi &amp; Jam Buka
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#C85A53] shrink-0 mt-0.5" />
                <span>Jl. Cipete Raya No. 14, Jakarta Selatan</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm">
                <Clock className="w-4 h-4 text-[#C85A53] shrink-0 mt-0.5" />
                <span>Selasa – Minggu: 07:00 – 19:00 WIB</span>
              </div>
            </div>

            <div className="bg-[#FFF9F0] rounded-2xl p-5 space-y-2.5">
              <div className="text-xs uppercase tracking-[0.18em] text-[#6D8C6B] font-bold">
                Kontak &amp; Pre-Order
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <Phone className="w-4 h-4 text-[#6D8C6B]" />
                <span>+62 811 9090 3636</span>
              </div>
              <p className="text-xs text-[#3B281E]/65">
                @crumbandco.bakery • Pemesanan hampers korporat dibuka setiap
                Senin.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#3B281E]/60">
          <span>© 2026 Crumb &amp; Co. Bakery. All rights reserved.</span>
          <span className="font-['Fraunces'] italic text-sm text-[#6D8C6B]">
            Naturally leavened daily
          </span>
        </div>
      </div>
    </section>
  );
}
