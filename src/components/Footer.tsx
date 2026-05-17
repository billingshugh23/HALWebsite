import { useState } from 'react';
import { Instagram, Mail, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-matte-black text-white">
      {/* Newsletter band */}
      <div className="border-b border-cream/10" style={{ backgroundColor: '#7A5A57' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <p className="section-label text-gold mb-3 tracking-widest">Stay in the Room</p>
              <h3 className="font-serif font-light text-cream text-3xl sm:text-4xl md:text-5xl leading-tight mb-3">
                Join the Inner Circle
              </h3>
              <p className="text-cream/55 font-light text-sm sm:text-base leading-relaxed max-w-sm">
                Events, planners, and wealth-centered resources — delivered to women who are building on purpose.
              </p>
            </div>
            <div>
              {submitted ? (
                <div className="flex flex-col gap-2">
                  <p className="font-serif text-2xl text-gold font-light">You're in.</p>
                  <p className="text-cream/55 text-sm font-light">Welcome to Her Amplified Life.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-cream/8 border border-cream/20 text-cream placeholder-cream/35 text-sm font-light px-5 py-4 focus:outline-none focus:border-gold transition-colors duration-300"
                    required
                  />
                  <button
                    type="submit"
                    className="whitespace-nowrap px-8 py-4 bg-gold text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                  >
                    Join Now
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-14 sm:pt-20 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 lg:gap-16 pb-10 sm:pb-16 border-b border-cream/10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-serif text-xl sm:text-2xl font-light text-cream tracking-editorial mb-4">
              Her Amplified Life
            </p>
            <p className="text-sm font-light leading-relaxed text-white/65 max-w-xs mb-6 sm:mb-8">
              Elevated spaces, intentional experiences, and wealth-centered conversations for ambitious women building success with purpose.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-white/55 hover:text-gold hover:border-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-white/55 hover:text-gold hover:border-gold transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
              <a
                href="mailto:hello@heramplifiedlife.com"
                className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-white/55 hover:text-gold hover:border-gold transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="section-label text-gold/60 mb-5">Navigate</p>
            <ul className="space-y-3">
              {[
                { label: 'Home', page: 'home' },
                { label: 'About Us', page: 'about' },
                { label: 'Programs', page: 'programs' },
                { label: 'Events', page: 'events' },
                { label: 'Partnerships', page: 'partnerships' },
              ].map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => handleNav(item.page)}
                    className="text-sm font-light text-white/65 hover:text-cream transition-colors duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label text-gold/60 mb-5">Connect</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@heramplifiedlife.com"
                  className="text-sm font-light text-white/65 hover:text-cream transition-colors duration-300"
                >
                  hello@heramplifiedlife.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-light text-white/65 hover:text-cream transition-colors duration-300"
                >
                  @heramplifiedlife
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs font-light text-white/40 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Her Amplified Life. All rights reserved.
          </p>
          <p className="text-xs font-light text-white/40 tracking-wide">
            Elevating Women. Amplifying Lives.
          </p>
        </div>
      </div>
    </footer>
  );
}
