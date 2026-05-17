import { useState } from 'react';
import { Target, Mic, BookOpen, Sparkles, Globe, Handshake } from 'lucide-react';

const audienceStats = [
  { value: '12K+', label: 'Instagram Following', note: 'and growing' },
  { value: '4,500+', label: 'Email Community', note: 'engaged subscribers' },
  { value: '300+', label: 'Event Attendance', note: 'per year across markets' },
  { value: '8.2%', label: 'Engagement Rate', note: '3x industry average' },
];

const benefits = [
  {
    Icon: Mic,
    title: 'Thought Leadership',
    description: 'Position your brand as an authority alongside curated expert voices.',
  },
  {
    Icon: Target,
    title: 'Speaking Opportunities',
    description: 'Share your message directly with a room of high-earning, high-intent women.',
  },
  {
    Icon: BookOpen,
    title: 'Educational Workshops',
    description: 'Lead intimate sessions that demonstrate your expertise and build lasting trust.',
  },
  {
    Icon: Sparkles,
    title: 'Curated Experiences',
    description: 'Bring your brand to life through premium, memorable event activations.',
  },
  {
    Icon: Globe,
    title: 'Co-Branded Visibility',
    description: 'Appear alongside Her Amplified Life across digital, print, and event channels.',
  },
  {
    Icon: Handshake,
    title: 'Long-Term Collaboration',
    description: 'Build relationships that extend far beyond a single event or season.',
  },
];

const budgetOptions = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
];

const goalOptions = [
  'Fulfill CSR commitments',
  'Build brand visibility',
  'Showcase product or service',
  'Attract high-earning women clients',
  'Other',
];

export default function Partnerships() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    title: '',
    phone: '',
    budget: '',
    goals: [] as string[],
    agree: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleGoalToggle = (goal: string) => {
    setForm((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter((g) => g !== goal)
        : [...prev.goals, goal],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.agree) setSubmitted(true);
  };

  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-[55vh] sm:min-h-[65vh] flex items-end pb-12 sm:pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/60 to-matte-black/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-28 sm:pt-32">
          <div className="editorial-divider mb-5 bg-gold" />
          <p className="section-label text-gold mb-4">Work With Us</p>
          <h1 className="font-serif font-light text-cream text-4xl sm:text-5xl md:text-7xl leading-tight max-w-2xl">
            Partnerships
          </h1>
          <p className="text-cream/65 font-light text-base sm:text-xl mt-4 sm:mt-6 max-w-lg leading-relaxed">
            Intentional collaborations designed to connect premium brands with ambitious, high-earning women.
          </p>
        </div>
      </section>

      {/* PARTNER VALUE */}
      <section className="py-16 sm:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="editorial-divider mb-5" />
              <p className="section-label mb-4">The Opportunity</p>
              <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black mb-7">
                A Room Worth Being In
              </h2>
              <div className="space-y-5 text-matte-black/65 font-light text-base sm:text-lg leading-relaxed">
                <p>
                  Her Amplified Life attracts high-earning women — entrepreneurs, executives, and professionals earning $150K to $250K+ — who are actively investing in their growth, their businesses, and their lives.
                </p>
                <p>
                  Our experiences are intimate and curated by design. We do not do mass-market activations. Every partnership is structured to feel intentional, premium, and aligned — because that is what our community expects and deserves.
                </p>
                <p>
                  Brand exposure here is relationship-driven. You are not buying a banner — you are earning a seat in a trusted space.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
                'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
                'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
                'https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
              ].map((src, i) => (
                <div key={i} className={`overflow-hidden ${i === 0 ? 'aspect-square' : i === 1 ? 'aspect-[3/4]' : i === 2 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                  <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE STATS */}
      <section className="py-16 sm:py-24 bg-mauve-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-10 sm:mb-14">
            <div className="editorial-divider mx-auto mb-5 bg-gold" />
            <p className="section-label text-gold mb-4">By the Numbers</p>
            <h2 className="section-heading text-3xl sm:text-4xl text-cream">The Audience</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-cream/10">
            {audienceStats.map((stat, i) => (
              <div key={i} className="bg-mauve-dark p-6 sm:p-8 lg:p-10 text-center hover:bg-mauve/50 transition-colors duration-400">
                <p className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-cream mb-2">{stat.value}</p>
                <p className="text-xs font-medium tracking-luxury uppercase text-cream/60 mb-1">{stat.label}</p>
                <p className="text-xs font-light text-gold/60">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP BENEFITS */}
      <section className="py-16 sm:py-28 bg-mauve-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-10 sm:mb-14">
            <div className="editorial-divider mb-5" />
            <p className="section-label mb-4">What We Offer</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black max-w-lg">
              Partnership Benefits
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="bg-white p-6 sm:p-8 card-hover group">
                <b.Icon
                  size={20}
                  className="text-gold mb-4 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <h3 className="font-serif text-lg sm:text-xl font-light text-matte-black mb-3">{b.title}</h3>
                <p className="text-sm font-light text-matte-black/60 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER INTEREST FORM */}
      <section className="py-16 sm:py-28 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-10 sm:mb-14">
            <div className="editorial-divider mx-auto mb-5" />
            <p className="section-label mb-4">Express Interest</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-matte-black mb-4">
              Let's Build Something Together
            </h2>
            <p className="text-matte-black/55 font-light text-base sm:text-lg">
              Complete the form below and our partnerships team will be in touch.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-12 sm:py-16 border border-matte-black/8">
              <div className="editorial-divider mx-auto mb-5" />
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-matte-black mb-3">Thank You</h3>
              <p className="text-matte-black/55 font-light">We'll be in touch with next steps.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7 sm:space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label className="section-label text-matte-black/40 block mb-3">First Name</label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    placeholder="First Name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="section-label text-matte-black/40 block mb-3">Last Name</label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    placeholder="Last Name"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="section-label text-matte-black/40 block mb-3">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email Address"
                  className="input-field"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label className="section-label text-matte-black/40 block mb-3">Company Name</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Company Name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="section-label text-matte-black/40 block mb-3">Job Title</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Job Title"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="section-label text-matte-black/40 block mb-3">Work Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Work Phone Number"
                  className="input-field"
                />
              </div>

              <div>
                <label className="section-label text-matte-black/40 block mb-4">Partnership Goals</label>
                <div className="space-y-3">
                  {goalOptions.map((goal) => (
                    <label key={goal} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        className={`w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-colors duration-300 ${
                          form.goals.includes(goal)
                            ? 'bg-mauve-dark border-mauve-dark'
                            : 'border-matte-black/25 group-hover:border-mauve-dark'
                        }`}
                        onClick={() => handleGoalToggle(goal)}
                      >
                        {form.goals.includes(goal) && (
                          <div className="w-2 h-2 bg-cream rounded-sm" />
                        )}
                      </div>
                      <span className="text-sm font-light text-matte-black/70 select-none" onClick={() => handleGoalToggle(goal)}>
                        {goal}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="section-label text-matte-black/40 block mb-3">Partnership Budget</label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full bg-transparent border-b border-matte-black/20 py-3 text-sm font-light text-matte-black focus:outline-none focus:border-mauve-dark transition-colors duration-300 cursor-pointer"
                  required
                >
                  <option value="">Select a budget range</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div
                  className={`w-4 h-4 border flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors duration-300 ${
                    form.agree
                      ? 'bg-mauve-dark border-mauve-dark'
                      : 'border-matte-black/25 group-hover:border-mauve-dark'
                  }`}
                  onClick={() => setForm({ ...form, agree: !form.agree })}
                >
                  {form.agree && <div className="w-2 h-2 bg-cream rounded-sm" />}
                </div>
                <span
                  className="text-sm font-light text-matte-black/60 leading-relaxed select-none"
                  onClick={() => setForm({ ...form, agree: !form.agree })}
                >
                  I agree to receive communications from Her Amplified Life regarding partnership opportunities and updates.
                </span>
              </label>

              <button type="submit" className="btn-primary w-full" disabled={!form.agree}>
                Submit Interest
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
