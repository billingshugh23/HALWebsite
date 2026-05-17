import { ArrowRight } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    alt: 'Sainte speaking at an event',
    caption: 'Keynote & Community',
  },
  {
    src: 'https://images.pexels.com/photos/1181744/pexels-photo-1181744.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    alt: 'Brunch moments',
    caption: 'Brunch & Blueprints',
  },
  {
    src: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    alt: 'Community interactions',
    caption: 'Community in Action',
  },
  {
    src: 'https://images.pexels.com/photos/733852/pexels-photo-733852.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
    alt: 'Planner lifestyle imagery',
    caption: 'The Amplified Planner',
  },
];

export default function About({ onNavigate }: AboutProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-end pb-12 sm:pb-20 overflow-hidden bg-matte-black">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(/brunch5.png)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/60 to-matte-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-28 sm:pt-32">
          <h1 className="font-serif font-light text-cream text-4xl sm:text-5xl md:text-7xl leading-tight whitespace-nowrap">
            About Her Amplified Life
          </h1>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section className="py-16 sm:py-24 lg:py-32 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <div className="aspect-[3/4] bg-beige overflow-hidden lg:sticky lg:top-28">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600&q=80"
                  alt="Sainte, Founder"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-8 lg:pt-4">
              <div className="editorial-divider mb-5" />
              <p className="section-label mb-4">The Founder</p>
              <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black mb-8">
                Why Sainte Built This
              </h2>

              <div className="space-y-5 text-matte-black/70 font-light text-base sm:text-lg leading-relaxed">
                <p>
                  Her Amplified Life was born from a realization that too many ambitious women were navigating their most important conversations in rooms that weren't built for them. Rooms that lacked intention, depth, and the kind of strategic clarity that actually moves the needle.
                </p>
                <p>
                  Sainte spent years working at the intersection of finance and community — watching women operate at extraordinary levels while quietly searching for alignment between their financial realities and the lives they genuinely wanted to build. That gap became the foundation.
                </p>
                <p>
                  The community Her Amplified Life has grown into reflects a singular belief: that ambitious women deserve spaces that are as elevated as they are. Spaces designed not for performance, but for real growth — in business, in wealth, and in vision.
                </p>
                <p>
                  Tools like The Amplified Planner exist because clarity is not a luxury. It's the precondition for everything. When a woman can see her income, her goals, her routines, and her next level on a single page, everything else begins to shift.
                </p>
                <p>
                  This is not a brand built for everyone. It is built for the woman who is already moving — and who needs a room worthy of where she's going.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 pt-8 sm:pt-10 border-t border-matte-black/8">
                {[
                  { value: '5+', label: 'Years in Finance' },
                  { value: '1,000+', label: 'Community Members' },
                  { value: '20+', label: 'Curated Events' },
                ].map((stat, i) => (
                  <div key={i}>
                    <p className="font-serif text-3xl sm:text-4xl font-light text-mauve-dark mb-2">{stat.value}</p>
                    <p className="text-xs font-medium tracking-luxury uppercase text-matte-black/40">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-16 sm:py-28 bg-mauve-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-10 sm:mb-16">
            <div className="editorial-divider mx-auto mb-5" />
            <p className="section-label mb-4">What We Stand For</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black">
              Rooted in Intention
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { title: 'Community', body: 'Real connections built on shared ambition, vulnerability, and mutual growth.' },
              { title: 'Clarity', body: 'Financial and lifestyle alignment as the foundation for every decision.' },
              { title: 'Elevation', body: 'Experiences and tools designed to lift, not just inspire.' },
              { title: 'Legacy', body: 'Building wealth and influence with a vision that outlasts the moment.' },
            ].map((v, i) => (
              <div key={i} className="bg-white p-6 sm:p-8 card-hover">
                <div className="w-8 h-px bg-gold mb-5" />
                <h3 className="font-serif text-xl sm:text-2xl font-light text-matte-black mb-3">{v.title}</h3>
                <p className="text-sm font-light text-matte-black/60 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="py-16 sm:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-8 sm:mb-12">
            <div className="editorial-divider mb-5" />
            <p className="section-label mb-4">Moments</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black">
              Inside the Experience
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden bg-beige">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs font-light text-matte-black/40 mt-2 sm:mt-3 tracking-wide">{img.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="py-16 sm:py-28 bg-mauve-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="editorial-divider mx-auto mb-5 bg-gold" />
          <p className="section-label text-gold mb-5">Partnerships</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-cream mb-5">
            Partner With a Community That Values Intention
          </h2>
          <p className="text-cream/65 font-light text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10">
            Collaborate with a brand built around meaningful conversations, elevated experiences, and ambitious women shaping culture, business, and legacy.
          </p>
          <button onClick={() => nav('partnerships')} className="btn-cream group">
            Explore Partnerships <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </main>
  );
}
