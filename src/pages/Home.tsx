import { useState, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const testimonials = [
  {
    quote: "Her Amplified Life created the kind of room I didn't realize I needed. Every detail was intentional.",
    name: 'TREMAINE HEMANS, ESQ',
    title: 'Attorney-at-Law',
  },
  {
    quote: 'Beautifully curated, intentional, and genuinely impactful. I left with clarity I had been searching for.',
    name: 'VANIA LAGUERRE',
    title: 'VP of Bank of America',
  },
  {
    quote: 'The conversations, strategy, and community were unmatched. This is the room every ambitious woman deserves.',
    name: 'WHITNEY MONESTIME',
    title: 'Registered Nurse',
  },
];

const brunchImages = [
  '/Brunch.png',
  '/brunch2.png',
  '/brunch3.png',
  '/brunch6.png',
  '/brunch7.png',
];

function BrunchCarousel({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((i) => (i + 1) % brunchImages.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: 'clamp(700px, 90vh, 1000px)' }}>
      {brunchImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: i === current ? 1 : 0,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-matte-black/60" />

      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-20 sm:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className="font-serif font-light text-cream text-3xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight whitespace-nowrap"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}
          >
            Brunch &amp; Blueprint Series
          </h2>
          <p
            className="font-light text-cream/90 text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.8)' }}
          >
            An intimate experience for ambitious women seeking clarity, connection, and strategic growth. Each gathering is curated for depth, not volume.
          </p>
          <button
            onClick={() => onNavigate('events')}
            className="inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 bg-gold text-white text-xs sm:text-sm font-medium tracking-luxury uppercase transition-all duration-400 hover:opacity-90 rounded-full"
          >
            Amplify Your Brunch Experience
          </button>
        </div>
      </div>
    </section>
  );
}

const plannerImages = ['/planner9.png', '/planner7.png', '/planner0.png'];

function PlannerCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((i) => (i + 1) % plannerImages.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: 'clamp(780px, 92vh, 1050px)' }}>
      {plannerImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1200"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            opacity: i === current ? 1 : 0,
            transitionDuration: '1200ms',
          }}
        />
      ))}

      <div className="absolute inset-0 bg-matte-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-matte-black/30 to-transparent" />

      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-20 sm:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <h2
            className="font-serif font-light text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 leading-none whitespace-nowrap"
            style={{
              textShadow: '0 2px 4px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)',
              letterSpacing: '-0.01em',
            }}
          >
            The Amplified Planner
          </h2>
          <p
            className="font-light text-white/90 text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}
          >
            A guided planner designed to help women align their finances, goals, routines, and next level intentionally. More than a planner — a framework for your amplified life.
          </p>
          <a
            href="https://myamplifiedyear.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 sm:px-14 py-4 sm:py-5 bg-gold text-white text-xs sm:text-sm font-semibold tracking-luxury uppercase transition-all duration-300 hover:opacity-90 hover:scale-[1.02] rounded-full shadow-lg"
          >
            Amplify Your Planning
          </a>
        </div>
      </div>
    </section>
  );
}

const communityImages = ['/Edited32.png', '/group1.png', '/HerAmplifiedLife copy.png'];

function CommunityCarousel({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    communityImages.forEach((src, i) => {
      const img = new Image();
      img.onload = () => setLoaded((prev) => { const next = [...prev]; next[i] = true; return next; });
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const t = setInterval(() => setCurrent((i) => (i + 1) % communityImages.length), 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: '600px' }}>
      {communityImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0"
          style={{
            backgroundImage: loaded[i] ? `url(${src})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: loaded[i] ? undefined : '#1a1a1a',
            opacity: i === current ? 1 : 0,
            transition: 'opacity 2000ms ease',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-matte-black/70 via-matte-black/20 to-transparent" />

      <div className="relative z-10 flex items-center justify-center min-h-[600px] px-4 sm:px-6 lg:px-12 py-20 sm:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <h2
            className="font-serif font-light text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)' }}
          >
            Your Next Level Deserves Community
          </h2>
          <p
            className="font-light text-white/85 text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}
          >
            Surround yourself with like-minded women!
          </p>
          <button
            onClick={() => onNavigate('about')}
            className="inline-flex items-center justify-center px-10 sm:px-14 py-4 sm:py-5 bg-gold text-white text-xs sm:text-sm font-semibold tracking-luxury uppercase transition-all duration-300 hover:opacity-90 hover:scale-[1.02] rounded-full shadow-lg"
          >
            What are you waiting for?
          </button>
        </div>
      </div>
    </section>
  );
}

function SainteImage() {
  return (
    <div className="relative aspect-[3/4] bg-beige overflow-hidden">
      <img
        src="/sainte2.png"
        alt="Sainte - Founder"
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const prevTestimonial = () => setActiveTestimonial((i) => (i - 1 + testimonials.length) % testimonials.length);
  const nextTestimonial = () => setActiveTestimonial((i) => (i + 1) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const rotatingWords = ['AMBITIOUS', 'CORPORATE-DRIVEN', 'HIGH-EARNING'];
  const [wordIndex, setWordIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % rotatingWords.length);
        setWordVisible(true);
      }, 400);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main>
      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-matte-black">
        <video
          className="w-full h-auto block"
          autoPlay
          muted
          loop
          playsInline
          poster="/HerAmplifiedLife.png"
          style={{ minHeight: '56.25vw' }}
        >
          <source src="/HerAmplifiedLife.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-matte-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black/60 via-transparent to-transparent" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-12">
          {/* Static headline structure — only the rotating word changes */}
          <h1
            className="font-serif font-light text-cream text-center leading-[1.15] text-3xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6 max-w-4xl"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.85)' }}
          >
            For the{' '}
            <span
              className="inline-block font-semibold"
              style={{
                color: '#D4B07A',
                textShadow: '0 0 30px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,0.95)',
                minWidth: '320px',
                opacity: wordVisible ? 1 : 0,
                transform: wordVisible ? 'translateY(0)' : 'translateY(-10px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              {rotatingWords[wordIndex]}
            </span>{' '}
            Woman Building Her Amplified Life
          </h1>

          {/* Animated paragraph — positioned absolute so it doesn't push button */}
          <div className="relative w-full max-w-xl text-center mb-8 sm:mb-10" style={{ height: '4rem' }}>
            <p
              className="absolute inset-0 flex items-center justify-center text-cream font-light text-sm sm:text-base lg:text-lg leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] px-2"
              style={{
                opacity: wordVisible ? 1 : 0,
                transition: 'opacity 0.4s ease',
              }}
            >
              Her Amplified Life curates intentional, elevated, purpose-driven, and community-driven experiences for the woman creating wealth and legacy.
            </p>
          </div>

          {/* Button stays fixed — never moves */}
          <button
            onClick={() => nav('about')}
            className="inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 bg-cream text-matte-black text-xs sm:text-sm font-semibold tracking-luxury uppercase transition-all duration-400 hover:bg-beige rounded-full"
          >
            Join the{' '}
            <span className="text-gold ml-1.5">Community</span>
          </button>
        </div>

        <button
          onClick={() => document.getElementById('press')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 text-cream/40 hover:text-cream transition-colors duration-300 animate-bounce"
        >
          <ChevronDown size={22} />
        </button>
      </section>

      {/* PROUDLY TRUSTED BY */}
      <section id="press" className="bg-warm-white border-y border-matte-black/8 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <p className="section-label text-center text-matte-black/40 mb-6 sm:mb-10">Proudly Trusted By</p>
          <div className="flex items-center justify-start sm:justify-between gap-6 sm:gap-6 overflow-x-auto pb-2 sm:pb-0 px-1">
            {[
              { src: '/voyage.png', alt: 'Voyage Miami', invert: true },
              { src: '/haccof.png', alt: 'Haitian American Chamber of Commerce of Florida', invert: false },
              { src: '/mdea.png', alt: 'Miami-Dade Economic Advocacy Trust', invert: false },
              { src: '/wsfl.png', alt: 'WSFL 39', invert: false },
              { src: '/canvas.png', alt: 'Canvas Rebel', invert: false },
            ].map((pub) => (
              <div key={pub.alt} className="flex items-center justify-center flex-shrink-0 sm:flex-1 h-20 sm:h-28 w-28 sm:w-auto">
                <img
                  src={pub.src}
                  alt={pub.alt}
                  className={`max-h-16 sm:max-h-24 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0${pub.invert ? ' invert' : ''}`}
                  style={{ maxWidth: '100%' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden">
        <div
          className="relative flex items-center justify-center"
          style={{
            height: '300px',
            backgroundImage: 'url(/brand.png)',
            backgroundAttachment: 'fixed',
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%',
          }}
        >
          <div className="absolute inset-0 bg-matte-black/65" />
          <div className="relative z-10 text-center px-4">
            <p className="section-label text-gold/80 mb-3 tracking-widest">Community</p>
            <h2
              className="font-serif font-light text-cream text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}
            >
              The Amplified Experience
            </h2>
            <div className="mt-5 mx-auto w-16 h-px bg-gold" />
          </div>
        </div>

        <div className="bg-white py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <div className="relative overflow-hidden">
              <div key={activeTestimonial} style={{ animation: 'fadeIn 0.6s ease forwards' }}>
                <p className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-matte-black leading-relaxed italic mb-10 sm:mb-12 px-2 sm:px-4">
                  {testimonials[activeTestimonial].quote}
                </p>
                <div className="editorial-divider mx-auto mb-5" />
                <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-gold mb-1 uppercase">
                  {testimonials[activeTestimonial].name}
                </p>
                <p className="text-xs sm:text-sm font-bold text-matte-black/60 tracking-wide">
                  {testimonials[activeTestimonial].title}
                </p>
              </div>

              <div className="flex items-center justify-center gap-6 sm:gap-8 mt-10 sm:mt-14">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-matte-black/20 flex items-center justify-center text-matte-black/50 hover:text-mauve-dark hover:border-mauve-dark transition-colors duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      className={`rounded-full transition-all duration-300 ${i === activeTestimonial ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-matte-black/20'}`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-matte-black/20 flex items-center justify-center text-matte-black/50 hover:text-mauve-dark hover:border-mauve-dark transition-colors duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRUNCH & BLUEPRINT SERIES */}
      <BrunchCarousel onNavigate={nav} />

      {/* QUIZ CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2
            className="font-serif font-light text-matte-black text-3xl sm:text-4xl md:text-5xl mb-6 leading-tight whitespace-nowrap"
          >
            What Type of Wealth Builder Are You?
          </h2>
          <p className="font-light text-matte-black/65 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Every woman builds wealth differently. Take the quiz to uncover your unique wealth-building archetype and get a personalized roadmap to your amplified life.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center px-10 sm:px-14 py-4 sm:py-5 bg-mauve-dark text-white text-xs sm:text-sm font-semibold tracking-luxury uppercase transition-all duration-300 hover:opacity-90 hover:scale-[1.02] rounded-full shadow-sm"
          >
            Take the Free Quiz <ArrowRight size={14} className="ml-2" />
          </a>
        </div>
      </section>

      {/* PLANNER */}
      <PlannerCarousel />

      {/* PARTNERSHIPS CTA */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="section-label text-gold mb-3 tracking-widest">Work With Us</p>
              <h2 className="font-serif font-light text-matte-black text-5xl sm:text-6xl md:text-7xl mb-4 leading-none">
                Let's
              </h2>
              <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl mb-8 leading-none text-gold italic">
                Partner.
              </h2>
              <button onClick={() => nav('partnerships')} className="btn-primary group">
                Explore Partnerships <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
            <div className="lg:pl-8 border-l-0 lg:border-l border-matte-black/10">
              <div className="w-8 h-px bg-gold mb-6" />
              <p className="font-light text-matte-black/70 text-lg sm:text-xl leading-relaxed">
                Her Amplified Life is designed for women who are building with intention. Our community values thoughtful partnerships, elevated experiences, and brands that understand the importance of growth, legacy, and meaningful connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <CommunityCarousel onNavigate={nav} />

      {/* FOUNDER PREVIEW */}
      <section className="py-16 sm:py-24 lg:py-32 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <SainteImage />
              <div className="absolute -top-4 -left-4 w-16 h-16 sm:w-24 sm:h-24 border border-gold hidden sm:block" />
            </div>
            <div className="lg:pl-8">
              <div className="editorial-divider mb-5" />
              <p className="section-label mb-3">The Founder</p>
              <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl text-matte-black mb-5">
                Meet Sainte
              </h2>
              <p className="text-matte-black/65 font-light text-base sm:text-lg leading-relaxed mb-8">
                Sainte created HerAmplifiedLife to build the kind of spaces ambitious women often struggle to find — intentional, elevated, strategic, and deeply rooted in growth.
              </p>
              <button onClick={() => nav('about')} className="btn-primary">
                Read the Story
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
