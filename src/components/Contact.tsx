import { useState } from 'react';
import { ArrowRight, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';

const WEB3FORMS_KEY = '48abb532-6acd-4861-84a4-53618031e4a9';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    eventType: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Event Inquiry from ${formData.name}`,
          from_name: 'ESSSqube Website',
          ...formData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', eventType: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28 text-white relative z-10 flora-divider">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {/* Left col - Form & Content */}
          <div className="flex flex-col max-w-[600px]">
            {/* Badge */}
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-black font-semibold flex items-center justify-center" style={{ fontSize: '11px' }}>
                6
              </div>
              <span className="border border-white/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 font-medium text-white/80" style={{ fontSize: '12px' }}>
                Get in touch
              </span>
            </div>

            {/* Heading */}
            <h2
              className="font-serif text-white mb-6"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
              }}
            >
              Let's create something memorable.
            </h2>
            <p className="text-white/60 mb-10 font-sans" style={{ fontSize: '15px', lineHeight: 1.6 }}>
              Whether it's a birthday bash, corporate summit, or sports tournament — we bring your vision to life. Fill out the form or reach us directly.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans mb-10 lg:mb-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="flora-input rounded-xl px-5 py-4 text-white placeholder:text-white/40"
                  style={{ fontSize: '14px' }}
                />
                <input
                  type="text"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  placeholder="Event Type"
                  className="flora-input rounded-xl px-5 py-4 text-white placeholder:text-white/40"
                  style={{ fontSize: '14px' }}
                />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email Address"
                className="flora-input rounded-xl px-5 py-4 text-white placeholder:text-white/40"
                style={{ fontSize: '14px' }}
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us about your requirements..."
                rows={4}
                className="flora-input rounded-xl px-5 py-4 text-white placeholder:text-white/40 resize-none"
                style={{ fontSize: '14px' }}
              ></textarea>
              
              <button
                type="submit"
                disabled={status === 'loading'}
                className="group relative h-[56px] rounded-xl overflow-hidden bg-[#F26522] flex items-center justify-center gap-3 w-full sm:w-auto sm:self-start sm:px-8 mt-2 transition-all duration-200 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <span className="text-white font-semibold tracking-wide relative z-10" style={{ fontSize: '14px' }}>
                    Sending...
                  </span>
                ) : status === 'success' ? (
                  <span className="flex items-center gap-2 text-white font-semibold tracking-wide relative z-10" style={{ fontSize: '14px' }}>
                    <CheckCircle size={18} /> Sent!
                  </span>
                ) : (
                  <>
                    <span className="text-white font-semibold tracking-wide relative z-10" style={{ fontSize: '14px' }}>
                      Send Message
                    </span>
                    <ArrowRight size={18} className="text-white relative z-10 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-red-400 text-sm mt-1">Something went wrong. Please try again or email us directly.</p>
              )}
            </form>
          </div>

          {/* Right col - Contact Info */}
          <div className="flex lg:justify-end items-center lg:items-start font-sans">
            <div className="flex flex-col gap-8 w-full lg:max-w-[320px] flora-card rounded-3xl p-8 sm:p-10">
              <div>
                <p className="text-white/40 uppercase tracking-widest mb-4 font-semibold" style={{ fontSize: '11px' }}>
                  Contact Details
                </p>
                <div className="space-y-6">
                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full flora-icon-box flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-[#F26522]" />
                    </div>
                    <div>
                      <p className="text-white font-medium mb-1" style={{ fontSize: '14px' }}>Office</p>
                      <p className="text-white/60 leading-relaxed" style={{ fontSize: '13px' }}>
                        Shimpoli, Borivali West<br />
                        Mumbai, Maharashtra 400092
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full flora-icon-box flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="text-[#F26522]" />
                    </div>
                    <div>
                      <p className="text-white font-medium mb-1" style={{ fontSize: '14px' }}>Phone</p>
                      <a href="tel:+917304383036" className="text-white/60 hover:text-[#F26522] transition-colors" style={{ fontSize: '13px' }}>
                        +91 73043 83036
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full flora-icon-box flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-[#F26522]" />
                    </div>
                    <div>
                      <p className="text-white font-medium mb-1" style={{ fontSize: '14px' }}>Email</p>
                      <a href="mailto:esssqubeevents@gmail.com" className="text-white/60 hover:text-[#F26522] transition-colors" style={{ fontSize: '13px' }}>
                        esssqubeevents@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
