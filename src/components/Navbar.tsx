import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Programs', page: 'programs' },
  { label: 'Events', page: 'events' },
  { label: 'Partnerships', page: 'partnerships' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-warm-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav('home')}
              className={`font-serif text-base sm:text-xl font-light tracking-editorial transition-colors duration-300 ${
                scrolled ? 'text-matte-black hover:text-mauve-dark' : 'text-white hover:text-mauve-light'
              }`}
            >
              Her Amplified Life
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNav(item.page)}
                  className={`text-xs font-medium tracking-luxury uppercase transition-colors duration-300 ${
                    scrolled
                      ? `text-matte-black/80 hover:text-mauve-dark ${currentPage === item.page ? 'text-mauve-dark' : ''}`
                      : `text-white/90 hover:text-white ${currentPage === item.page ? 'text-white' : ''}`
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleNav('contact')}
                className="hidden lg:inline-flex btn-primary text-xs py-3 px-6"
              >
                Get in Touch
              </button>
              <button
                className={`lg:hidden transition-colors duration-300 p-1 ${scrolled ? 'text-matte-black' : 'text-white'}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-warm-white flex flex-col items-center justify-center transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-6 sm:gap-8 px-6 w-full max-w-sm">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => handleNav(item.page)}
              className="font-serif text-2xl sm:text-3xl font-light text-matte-black hover:text-mauve-dark transition-colors duration-300"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('contact')}
            className="mt-2 btn-primary w-full text-center"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </>
  );
}
