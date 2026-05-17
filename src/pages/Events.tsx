import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';

interface EventsProps {
  onNavigate: (page: string) => void;
}

const pastEvents = [
  {
    image: 'https://images.pexels.com/photos/1181744/pexels-photo-1181744.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    title: 'Brunch & Blueprints',
    location: 'Miami, FL',
    date: 'Spring 2024',
    attendance: '32 women',
    quote: '"I walked away with three business connections and a completely new perspective on my wealth strategy."',
    takeaway: 'Financial positioning for the next level',
  },
  {
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    title: 'Vision & Capital Forum',
    location: 'Atlanta, GA',
    date: 'Fall 2023',
    attendance: '45 women',
    quote: '"The caliber of women in that room was unmatched. This is what intentional curation looks like."',
    takeaway: 'Legacy planning through community capital',
  },
  {
    image: 'https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    title: 'Executive Alignment Session',
    location: 'New York, NY',
    date: 'Winter 2023',
    attendance: '28 women',
    quote: '"Three hours that changed how I approach my business decisions. Worth every second."',
    takeaway: 'Strategy alignment for executives & founders',
  },
];

const speakers = [
  { name: 'Dr. Renée Chambers', title: 'Wealth Strategist & Author' },
  { name: 'Maya Ellison', title: 'CEO, Ellison Capital Group' },
  { name: 'Jasmine Forte', title: 'Lifestyle & Financial Coach' },
  { name: 'Sainte', title: 'Founder, Her Amplified Life' },
];

const quarterlyCalendar = [
  { quarter: 'Q1', theme: 'Wealth Positioning', description: 'Start the year with financial clarity and strategic intent.' },
  { quarter: 'Q2', theme: 'Lifestyle & Legacy', description: 'Align your values, vision, and the life you are building.' },
  { quarter: 'Q3', theme: 'Community & Capital', description: 'Expand your network and access to resources that matter.' },
  { quarter: 'Q4', theme: 'Executive Vision', description: 'Close the year with executive-level planning and foresight.' },
];

export default function Events({ onNavigate }: EventsProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-[55vh] sm:min-h-[65vh] flex items-end pb-12 sm:pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/60 to-matte-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-28 sm:pt-32">
          <div className="editorial-divider mb-5 bg-gold" />
          <p className="section-label text-gold mb-4">Curated Experiences</p>
          <h1 className="font-serif font-light text-cream text-4xl sm:text-5xl md:text-7xl leading-tight max-w-2xl">
            Events
          </h1>
          <p className="text-cream/65 font-light text-base sm:text-xl mt-4 sm:mt-6 max-w-lg leading-relaxed">
            Curated experiences designed for ambitious women ready to connect, grow, and expand intentionally.
          </p>
        </div>
      </section>

      {/* UPCOMING EVENT */}
      <section className="py-16 sm:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] bg-beige overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1181744/pexels-photo-1181744.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                  alt="Brunch and Blueprints"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-mauve-dark text-cream text-xs font-medium tracking-luxury uppercase px-3 py-1.5 sm:px-4 sm:py-2">
                Upcoming
              </div>
            </div>
            <div className="lg:pl-8">
              <div className="editorial-divider mb-5" />
              <p className="section-label mb-4">Signature Event</p>
              <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black mb-5">
                Brunch &amp; Blueprints
              </h2>

              <div className="flex flex-col gap-3 mb-7">
                <div className="flex items-center gap-3 text-sm font-light text-matte-black/60">
                  <Calendar size={14} className="text-gold flex-shrink-0" />
                  <span>Date TBA — Stay on the list for priority access</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-light text-matte-black/60">
                  <MapPin size={14} className="text-gold flex-shrink-0" />
                  <span>Miami, FL &amp; Select Cities</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-light text-matte-black/60">
                  <Users size={14} className="text-gold flex-shrink-0" />
                  <span>Intimate guest list — 20 to 40 women</span>
                </div>
              </div>

              <p className="text-matte-black/65 font-light text-base sm:text-lg leading-relaxed mb-8">
                An intimate, curated gathering for ambitious women seeking clarity, connection, and strategic growth. Premium dining, facilitated conversation, and the kind of networking that actually moves you forward.
              </p>
              <button className="btn-primary group">
                Reserve Your Seat <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PAST EVENTS */}
      <section className="py-16 sm:py-28 bg-mauve-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-10 sm:mb-14">
            <div className="editorial-divider mb-5" />
            <p className="section-label mb-4">Recent Gatherings</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black">
              Past Events
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {pastEvents.map((event, i) => (
              <div key={i} className="bg-white card-hover group">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium tracking-luxury uppercase text-matte-black/40">{event.date}</span>
                    <span className="text-xs font-medium tracking-luxury uppercase text-gold">{event.attendance}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-matte-black mb-1">{event.title}</h3>
                  <p className="text-xs font-light text-matte-black/40 mb-5">{event.location}</p>
                  <div className="editorial-divider mb-4" />
                  <p className="font-serif text-sm sm:text-base font-light text-matte-black/70 italic leading-relaxed mb-4">
                    {event.quote}
                  </p>
                  <p className="text-xs font-light text-mauve-dark uppercase tracking-wide">{event.takeaway}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY IN ACTION */}
      <section className="py-16 sm:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-10 sm:mb-14">
            <div className="editorial-divider mb-5" />
            <p className="section-label mb-4">Voices in the Room</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black">
              Community in Action
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {speakers.map((speaker, i) => (
              <div key={i} className="group">
                <div className="aspect-square bg-beige overflow-hidden mb-3 sm:mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-mauve-light to-beige flex items-end p-4">
                    <div className="w-full h-2/3 bg-matte-black/5 rounded-sm" />
                  </div>
                </div>
                <p className="font-serif text-base sm:text-lg font-light text-matte-black">{speaker.name}</p>
                <p className="text-xs font-light text-matte-black/50 mt-1">{speaker.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUARTERLY CALENDAR */}
      <section className="py-16 sm:py-28 bg-matte-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-10 sm:mb-14 text-center">
            <div className="editorial-divider mx-auto mb-5 bg-gold" />
            <p className="section-label text-gold mb-4">Annual Rhythm</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-cream">
              Quarterly Event Calendar
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cream/10">
            {quarterlyCalendar.map((q, i) => (
              <div key={i} className="bg-matte-black p-6 sm:p-8 lg:p-10 hover:bg-mauve-dark/80 transition-colors duration-400 group">
                <p className="font-serif text-4xl sm:text-5xl font-light text-gold/30 mb-5 group-hover:text-gold/60 transition-colors duration-400">
                  {q.quarter}
                </p>
                <div className="w-8 h-px bg-gold/30 mb-4 group-hover:w-12 transition-all duration-400" />
                <h3 className="font-serif text-lg sm:text-xl font-light text-cream mb-3">{q.theme}</h3>
                <p className="text-sm font-light text-cream/40 leading-relaxed">{q.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPONSOR CTA */}
      <section className="py-16 sm:py-28 bg-mauve-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="editorial-divider mx-auto mb-5 bg-gold" />
          <p className="section-label text-gold mb-5">Sponsorship</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-cream mb-5">
            Bring Your Brand Into the Room
          </h2>
          <p className="text-cream/65 font-light text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10">
            Connect with a curated audience of high-earning women through intentional partnership experiences.
          </p>
          <button onClick={() => nav('partnerships')} className="btn-cream group">
            Sponsor an Event <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* CORPORATE PACKAGES */}
      <section className="py-16 sm:py-28 bg-mauve-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="editorial-divider mb-5" />
              <p className="section-label mb-4">Corporate</p>
              <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black mb-5">
                Bring Your Team
              </h2>
              <p className="text-matte-black/65 font-light text-base sm:text-lg leading-relaxed mb-8">
                Companies can sponsor attendance for leadership teams, ERGs, executives, or high-potential employees. Invest in your women leaders through meaningful, curated experiences.
              </p>
              <button onClick={() => nav('partnerships')} className="btn-primary">
                Corporate Inquiries
              </button>
            </div>

            <div className="bg-warm-white p-6 sm:p-10 border border-matte-black/8">
              <div className="editorial-divider mb-5" />
              <p className="section-label mb-4">Employer Support</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-matte-black mb-4">
                Need Employer Approval?
              </h3>
              <p className="text-matte-black/60 font-light leading-relaxed mb-7">
                Download our professional template to request company-sponsored access to Her Amplified Life events and programs.
              </p>
              <button className="btn-outline">
                Download Template
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
