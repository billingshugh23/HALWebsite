import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('hal_popup_dismissed');
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    sessionStorage.setItem('hal_popup_dismissed', 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && email) {
      setSubmitted(true);
      setTimeout(() => {
        handleDismiss();
      }, 2500);
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-matte-black/60 backdrop-blur-sm"
        onClick={handleDismiss}
      />
      <div className="relative bg-warm-white w-full max-w-sm sm:max-w-md p-6 sm:p-10 shadow-2xl animate-fade-in border-t-2 border-mauve">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 text-matte-black/30 hover:text-matte-black transition-colors duration-300"
        >
          <X size={18} />
        </button>

        <div className="editorial-divider mb-5 sm:mb-6" />

        {submitted ? (
          <div className="text-center py-4">
            <p className="font-serif text-xl sm:text-2xl font-light text-matte-black mb-3">
              Welcome to the List
            </p>
            <p className="text-sm font-light text-matte-black/60">
              Expect elevated updates in your inbox.
            </p>
          </div>
        ) : (
          <>
            <p className="section-label mb-3 sm:mb-4">Community</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-matte-black leading-tight mb-3">
              Stay Connected to the Amplified Life
            </h3>
            <p className="text-sm font-light text-matte-black/60 leading-relaxed mb-6 sm:mb-8">
              Get updates on events, planners, community experiences, and wealth-centered resources.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="input-field"
                required
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="input-field"
                required
              />
              <button type="submit" className="btn-primary w-full mt-2">
                Join the List
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
