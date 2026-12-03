import { useState, useEffect } from 'react';
import { Menu, X, Package } from 'lucide-react';

const LINKS = [
  { id: 'hero', label: 'Beranda' },
  { id: 'oven', label: 'Jadwal Oven' },
  { id: 'box', label: 'Rakit Kotak' },
  { id: 'faq', label: 'FAQ' },
  { id: 'store', label: 'Toko Roti' },
];

function WheatCroissantMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" fill="#F4E9D7" stroke="#3B281E" strokeWidth="1.5" />
      <path
        d="M11 23C11 17.5 15 13.5 20 13.5C25 13.5 29 17.5 29 23C29 25 27.2 26.5 25.5 25.5C23.8 24.5 22 24 20 24C18 24 16.2 24.5 14.5 25.5C12.8 26.5 11 25 11 23Z"
        fill="#C85A53"
        fillOpacity="0.88"
      />
      <path
        d="M16 14.5L17.5 23.5M24 14.5L22.5 23.5M20 13.5V24"
        stroke="#FFF9F0"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ activeView, onSelectView }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    onSelectView(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 shrink-0 z-40 px-4 sm:px-8 pt-3 sm:pt-4">
        <div
          className={`mx-auto flex items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? 'max-w-5xl px-5 py-2.5 bg-[#FFF9F0]/75 backdrop-blur-md border border-[#3B281E]/15 shadow-md'
              : 'max-w-7xl px-1 py-2.5 bg-transparent border border-transparent'
          }`}
        >
          {/* Left Logo */}
          <button
            onClick={() => handleNav('hero')}
            className="inline-flex items-center gap-2.5 group shrink-0 cursor-pointer"
          >
            <WheatCroissantMark className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-['Fraunces'] text-xl font-semibold tracking-tight text-[#3B281E]">
              Crumb &amp; Co.
            </span>
          </button>

          {/* Center Links */}
          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#C85A53]'
                      : 'text-[#3B281E]/70 hover:text-[#3B281E]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#C85A53] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Action + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleNav('box')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6D8C6B] hover:bg-[#3B281E] text-[#FFF9F0] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Pre-Order Box</span>
            </button>

            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu navigasi"
              className="md:hidden p-2.5 rounded-full bg-[#F4E9D7] text-[#3B281E] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          sidebarOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setSidebarOpen(false)}
          className="absolute inset-0 bg-[#3B281E]/40 backdrop-blur-xs"
        />

        <aside
          className={`absolute top-2 bottom-2 right-2 w-72 max-w-[82vw] bg-[#FFF9F0] text-[#3B281E] rounded-3xl shadow-2xl border border-[#3B281E]/10 p-6 flex flex-col justify-between transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : 'translate-x-[110%]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#3B281E]/10">
              <div className="flex items-center gap-2.5">
                <WheatCroissantMark className="w-8 h-8" />
                <span className="font-['Fraunces'] text-lg font-semibold text-[#3B281E]">
                  Crumb &amp; Co.
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup navigasi"
                className="p-2 rounded-full bg-[#F4E9D7] text-[#3B281E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {LINKS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#6D8C6B] text-[#FFF9F0]'
                        : 'text-[#3B281E]/85 hover:bg-[#F4E9D7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#FFF9F0]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#3B281E]/10 space-y-3">
            <button
              onClick={() => handleNav('box')}
              className="w-full py-3 rounded-full bg-[#C85A53] text-[#FFF9F0] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Package className="w-4 h-4" />
              <span>Rakit Kotak Kue</span>
            </button>
            <p className="text-[11px] text-center text-[#3B281E]/55">
              Ragi Alami 36 Jam • Mentega Normandia
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
