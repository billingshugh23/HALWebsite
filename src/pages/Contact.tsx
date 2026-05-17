import { useState } from 'react';
import { Mail, Instagram } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSubmitted(true);
  };

  return (
    <main>
      <section className="pt-28 sm:pt-40 pb-16 sm:pb-28 bg-warm-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="editorial-divider mb-5" />
          <p className="section-label mb-4">Get in Touch</p>
          <h1 className="section-heading text-4xl sm:text-5xl md:text-7xl text-matte-black mb-5">
            Let's Connect
          </h1>
          <p className="text-matte-black/55 font-light text-base sm:text-xl max-w-lg leading-relaxed mb-10 sm:mb-16">
            Whether you're interested in events, partnerships, or community — we'd love to hear from you.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              {submitted ? (
                <div className="py-8">
                  <div className="editorial-divider mb-6" />
                  <h3 className="font-serif text-3xl font-light text-matte-black mb-3">Message Received</h3>
                  <p className="text-matte-black/55 font-light">We'll be in touch shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label className="section-label text-matte-black/40 block mb-3">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name"
                      className="input-field"
                      required
                    />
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
                  <div>
                    <label className="section-label text-matte-black/40 block mb-3">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help?"
                      rows={5}
                      className="input-field resize-none"
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-10">
              <div>
                <p className="section-label mb-4">Reach Us Directly</p>
                <div className="space-y-4">
                  <a
                    href="mailto:hello@heramplifiedlife.com"
                    className="flex items-center gap-3 text-matte-black/70 hover:text-mauve-dark transition-colors duration-300"
                  >
                    <Mail size={16} strokeWidth={1.5} />
                    <span className="text-sm font-light">hello@heramplifiedlife.com</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-matte-black/70 hover:text-mauve-dark transition-colors duration-300"
                  >
                    <Instagram size={16} strokeWidth={1.5} />
                    <span className="text-sm font-light">@heramplifiedlife</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-matte-black/8 pt-10">
                <p className="font-serif text-2xl font-light text-matte-black mb-3">
                  "The kind of spaces ambitious women need."
                </p>
                <p className="text-xs font-light text-matte-black/40 uppercase tracking-wider">
                  Her Amplified Life
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
