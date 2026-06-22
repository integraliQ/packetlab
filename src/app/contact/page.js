"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NetworkBackground from "@/components/NetworkBackground";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "CCNA",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const coursesList = [
    "CCNA (Cisco Certified Network Associate)",
    "CCNP Enterprise",
    "Networking Fundamentals",
    "Network Security",
    "General Inquiry",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Name and Phone fields are required.");
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi PacketLab, I am interested in joining a demo class for ${formData.course || "Networking Courses"}. Let me know the upcoming batch schedule.`
    );
    window.open(`https://wa.me/919656250000?text=${text}`, "_blank");
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-slate-50 relative">
        <div className="grid-pattern absolute inset-0 opacity-40 pointer-events-none" />

        {/* Hero title */}
        <section className="relative bg-gradient-to-b from-brand-navy to-slate-950 text-white py-16 overflow-hidden">
          <NetworkBackground />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-brand-cyan text-xs font-bold uppercase tracking-widest bg-brand-blue/20 px-3 py-1 rounded-full border border-brand-blue/30 inline-block mb-3">
              Connect With Us
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Start Your Networking Career Journey
            </h1>
            <p className="text-slate-300 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
              Book a free demo session or request detailed syllabus guidelines. Our team will get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Contact Content Grid */}
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Contact Information Cards (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">

              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200/50">
                <h3 className="text-xl font-bold text-brand-navy mb-6">
                  Academy Contact Info
                </h3>
                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/5 flex items-center justify-center text-brand-blue shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Physical Location</h4>
                      <p className="text-slate-505 text-xs sm:text-sm mt-1 leading-relaxed">
                        7th Floor, Capital City, Korappath Lane,<br />
                        Round North, Thrissur, Kerala - 680001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/5 flex items-center justify-center text-brand-blue shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Phone / Mobile</h4>
                      <p className="text-slate-505 text-xs sm:text-sm mt-1">
                        <a href="tel:9656250000" className="hover:text-brand-blue transition-colors">
                          965 625 0000
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/5 flex items-center justify-center text-brand-blue shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Email Address</h4>
                      <p className="text-slate-505 text-xs sm:text-sm mt-1">
                        <a href="mailto:mail@packetlab.in" className="hover:text-brand-blue transition-colors">
                          mail@packetlab.in
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Card */}
              <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 p-8 rounded-2xl shadow-md">
                <h3 className="text-lg font-bold text-emerald-800 mb-3 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Need a Faster Response?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  Chat with our program advisors directly on WhatsApp to query course fees, duration, and class timings instantly.
                </p>
                <button
                  onClick={handleWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-705 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-emerald-600/10"
                >
                  Message on WhatsApp
                </button>
              </div>
            </div>

            {/* Contact Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200/50">
                {isSubmitted ? (
                  <div className="text-center py-12 flex flex-col items-center gap-4">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
                    <h3 className="text-2xl font-bold text-brand-navy mt-4">
                      Request Submitted!
                    </h3>
                    <p className="text-slate-500 text-sm max-w-md mx-auto">
                      Thank you for contacting PacketLab. One of our course instructors will reach out to your phone number shortly to schedules your demo.
                    </p>
                    <button
                      onClick={handleWhatsApp}
                      className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Open WhatsApp Chat
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <h3 className="text-xl font-bold text-brand-navy mb-2">
                      Book Free Demo Class
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Your Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your Name"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-colors text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder=" 965 625 0000"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder=" mail@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-colors text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="course" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Program Interest
                        </label>
                        <select
                          id="course"
                          value={formData.course}
                          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-colors text-sm appearance-none cursor-pointer"
                        >
                          {coursesList.map((course) => (
                            <option key={course} value={course}>
                              {course}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Additional Message / Questions
                      </label>
                      <textarea
                        id="message"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder=" Let us know if you prefer weekday or weekend classes..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-colors text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting Inquiry..." : "Submit & Request Call"}
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* Map Location Section */}
        {/*<section className="py-16 bg-white border-t border-slate-200/50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-extrabold text-brand-navy mb-6">
              Our Training Center Location
            </h3>
            <p className="text-slate-500 max-w-lg mx-auto text-sm mb-10">
              Conveniently situated in Round North, Thrissur. Visit us for a physical tour of our network rack setups and training classrooms.
            </p>
            
             <div className="relative w-full h-[400px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-950/5" />
              <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
                <MapPin className="w-12 h-12 text-brand-blue animate-bounce" />
                <h4 className="font-bold text-lg text-slate-800">PacketLab Training Center</h4>
                <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
                  7th Floor, Capital City Building, Korappath Lane, Round North, Thrissur, Kerala - 680001
                </p>
                <a
                  href="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15690.633516929056!2d76.216814!3d10.52755!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x43e335e8e7ded3af%3A0x8a133439fc1c0a01!2sintegraliQ!5e0!3m2!1sen!2sin!4v1781953007837!5m2!1sen!2sin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
                >
                  Open in Google Maps
                </a>
              </div>
            </div> 
          </div>
        </section>*/}

      </main>

      <Footer />
    </>
  );
}
