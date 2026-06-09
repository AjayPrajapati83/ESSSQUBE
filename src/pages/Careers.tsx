import React, { useState } from 'react';
import PillNav from '../components/PillNav';
import Footer from '../components/Footer';

export default function Careers() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    education: '',
    address: '',
    reason: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    // TODO: Connect this to contact@essqube.in via an email service
    alert('Thank you for applying! Your application has been successfully submitted.');
    
    // Reset form locally
    setFormData({
      name: '',
      phone: '',
      email: '',
      education: '',
      address: '',
      reason: '',
    });
  };

  return (
    <div className="min-h-screen flora-bg text-white flex flex-col relative">
      <PillNav />

      {/* Hero Section for Careers */}
      <div className="pt-32 pb-16 px-6 relative z-10 flex flex-col items-center flex-1">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center mb-12 text-center animate-fade-in-up">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-6 border-2 border-white/10 shadow-2xl">
            <img src="/New logo .png" alt="ESSSqube Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-4 text-white">Join the ESSSqube Family</h1>
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl font-light italic">
            "We are always looking for passionate, creative, and driven individuals to help us craft unforgettable experiences. Your vision, your expertise, our future."
          </p>
        </div>

        {/* Application Form */}
        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle glow effect behind form */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#F26522]/5 blur-[120px] rounded-full pointer-events-none z-0" />
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-sm font-medium text-white/80 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-white/80 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Email ID</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-sm font-medium text-white/80 mb-2">Highest Education</label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] transition-colors"
                  placeholder="e.g. B.Tech, MBA"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-white/80 mb-2">Current Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] transition-colors"
                  placeholder="City, State"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Why do you want to join ESSSqube?</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] transition-colors resize-none"
                placeholder="Tell us about your passion for events and how you can contribute..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Upload Resume</label>
              <div className="relative">
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  required
                  className="block w-full text-sm text-white/60
                    file:mr-4 file:py-3 file:px-6
                    file:rounded-xl file:border-0
                    file:text-sm file:font-semibold
                    file:bg-white/10 file:text-white
                    hover:file:bg-[#F26522] file:transition-colors
                    border border-white/10 rounded-xl bg-white/5
                    focus:outline-none focus:border-[#F26522] transition-colors"
                />
              </div>
              <p className="text-white/40 text-xs mt-2">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-white text-black font-semibold rounded-xl py-4 hover:bg-[#F26522] hover:text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-white/10 hover:shadow-[#F26522]/30"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
