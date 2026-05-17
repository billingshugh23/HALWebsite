import { ArrowRight } from 'lucide-react';

interface ProgramsProps {
  onNavigate: (page: string) => void;
}

const programs = [
  {
    number: '01',
    title: 'Brunch & Blueprints',
    subtitle: 'Signature Gathering',
    description:
      'An intimate, curated experience for ambitious women seeking clarity, connection, and strategic growth. Each event is designed with intention — from the conversation topics to the guest list.',
    image: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    cta: 'View Events',
    ctaPage: 'events',
    details: [
      'Curated guest list of 20–40 women',
      'Facilitated strategic conversations',
      'Premium dining experience',
      'Networking & relationship building',
    ],
  },
  {
    number: '02',
    title: 'The Amplified Planner',
    subtitle: 'Guided Resource',
    description:
      'A guided planner designed to help women align their finances, goals, routines, and next level intentionally. More than a productivity tool — a framework for building your amplified life.',
    image: 'https://images.pexels.com/photos/733852/pexels-photo-733852.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    cta: 'Purchase Planner',
    ctaPage: 'programs',
    details: [
      'Financial alignment framework',
      'Goal setting methodology',
      'Daily & weekly routines',
      'Vision & legacy planning',
    ],
  },
  {
    number: '03',
    title: 'Q4 2027 Executive Retreat',
    subtitle: 'Upcoming Experience',
    description:
      'An exclusive, multi-day retreat for high-achieving women executives and entrepreneurs. Immersive strategy sessions, expert speakers, and an elevated environment to recalibrate your vision.',
    image: 'https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    cta: 'Join Interest List',
    ctaPage: 'contact',
    details: [
      'Multi-day immersive experience',
      'Expert speaker sessions',
      'Private strategy workshops',
      'Executive networking',
    ],
    badge: 'Coming Q4 2027',
  },
];

export default function Programs({ onNavigate }: ProgramsProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main>
      {/* HERO */}
      <section className="relative bg-cream pt-28 sm:pt-40 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-beige hidden lg:block" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="editorial-divider mb-5" />
          <p className="section-label mb-4">What We Offer</p>
          <h1 className="section-heading text-5xl sm:text-6xl md:text-8xl text-matte-black mb-5 max-w-2xl">
            Programs
          </h1>
          <p className="text-matte-black/60 font-light text-base sm:text-xl max-w-lg leading-relaxed">
            Experiences, tools, and intentional resources designed to support ambitious women in every stage of growth.
          </p>
        </div>
      </section>

      {/* PROGRAMS LIST */}
      <section className="bg-warm-white">
        {programs.map((program, i) => (
          <div
            key={i}
            className={`py-16 sm:py-24 ${i % 2 === 1 ? 'bg-mauve-bg' : 'bg-warm-white'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
                <div className={i % 2 === 1 ? 'order-1 lg:order-2' : ''}>
                  <div className="relative">
                    <div className="aspect-[4/3] bg-beige overflow-hidden">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    {program.badge && (
                      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-mauve-dark text-cream text-xs font-medium tracking-luxury uppercase px-3 py-1.5 sm:px-4 sm:py-2">
                        {program.badge}
                      </div>
                    )}
                  </div>
                </div>

                <div className={`${i % 2 === 1 ? 'order-2 lg:order-1' : ''} lg:px-8`}>
                  <div className="editorial-divider mb-5" />
                  <p className="section-label mb-2">{program.subtitle}</p>
                  <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black mb-5">
                    {program.title}
                  </h2>
                  <p className="text-matte-black/65 font-light text-base sm:text-lg leading-relaxed mb-7">
                    {program.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {program.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <div className="w-1 h-1 bg-gold rounded-full flex-shrink-0" />
                        <span className="text-sm font-light text-matte-black/60">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => nav(program.ctaPage)}
                    className="btn-primary group"
                  >
                    {program.cta} <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-28 bg-matte-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="editorial-divider mx-auto mb-5 bg-gold" />
          <p className="section-label text-gold mb-5">Ready to Begin</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-cream mb-5">
            Find the Right Experience for You
          </h2>
          <p className="text-cream/60 font-light text-base sm:text-lg leading-relaxed max-w-lg mx-auto mb-10">
            Whether you're seeking community, strategy, or the tools to build your amplified life — there's a place for you here.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => nav('events')} className="btn-cream">
              View Events
            </button>
            <button onClick={() => nav('partnerships')} className="btn-outline-cream">
              Partner With Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
