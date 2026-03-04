import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, Map } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
export function ContactPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const defaultService = searchParams.get('service') || '';
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService,
    message: ''
  });
  const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>

  {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend only - no actual submission
    alert('Thank you for your message. We will get back to you shortly!');
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      message: ''
    });
  };
  return (
    <PageTransition>
      {/* Hero Banner */}
      <section
        className="relative py-20 bg-brand-navy"
        aria-label="Contact ZETELC SYSTEMS for security services in Kenya">

        <div className="container-inner text-center px-4">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Contact ZETELC SYSTEMS in Nairobi
            </h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto">
              Ready to secure your home or business in Kenya? Contact us today
              for a free site survey, quote, or consultation on CCTV, electric
              fencing, biometric systems, and more.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding bg-brand-black min-h-screen">
        <div className="container-inner">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <ScrollReveal direction="right">
                <div className="card-base">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Request a Free Security Quote
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-400 mb-2">

                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="input-field"
                          placeholder="John Doe" />

                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-gray-400 mb-2">

                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="input-field"
                          placeholder="07XX XXX XXX" />

                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-400 mb-2">

                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="john@example.com" />

                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-gray-400 mb-2">

                        Service Needed
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="input-field appearance-none">

                        <option value="">Select a service...</option>
                        <option value="cctv">CCTV Camera Installation</option>
                        <option value="bell">
                          Electric Bell (Manual & Automatic)
                        </option>
                        <option value="biometric">
                          Biometric Hardware & Software
                        </option>
                        <option value="fence">
                          Electric Fence Installation
                        </option>
                        <option value="electrical">
                          Electrical Materials Supply
                        </option>
                        <option value="supplies">
                          Whiteboard & General Supplies
                        </option>
                        <option value="other">Other / General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-400 mb-2">

                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="input-field resize-none"
                        placeholder="Tell us about your requirements...">
                      </textarea>
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full md:w-auto">

                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </button>
                  </form>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Info & Map */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal direction="left" delay={0.1}>
                <div className="card-base flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      Call Us in Nairobi
                    </h3>
                    <p className="text-brand-muted mb-1">
                      Mon-Sat from 8am to 6pm EAT
                    </p>
                    <a
                      href="tel:0717170230"
                      className="block text-white hover:text-brand-green transition-colors font-medium">

                      0717 170 230
                    </a>
                    <a
                      href="tel:0716098646"
                      className="block text-white hover:text-brand-green transition-colors font-medium">

                      0716 098 646
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.2}>
                <div className="card-base flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      Email ZETELC SYSTEMS
                    </h3>
                    <p className="text-brand-muted mb-1">
                      We'll respond within 24 hours
                    </p>
                    <a
                      href="mailto:zetelcsystems@gmail.com"
                      className="block text-white hover:text-brand-green transition-colors font-medium break-all">

                      zetelcsystems@gmail.com
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.3}>
                <div className="card-base flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      Our Location
                    </h3>
                    <p className="text-brand-muted">
                      Nairobi, Kenya
                      <br />
                      Serving Nairobi, Kiambu, Mombasa, Nakuru & all regions
                      nationwide
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Map Placeholder */}
              <ScrollReveal direction="left" delay={0.4}>
                <div className="h-48 rounded-xl bg-gray-900 border border-gray-800 flex flex-col items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80')] bg-cover bg-center opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-30 transition-all duration-500"></div>
                  <Map className="w-8 h-8 text-brand-green mb-2 relative z-10" />
                  <span className="text-white font-medium relative z-10">
                    Nairobi, Kenya
                  </span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>);

}