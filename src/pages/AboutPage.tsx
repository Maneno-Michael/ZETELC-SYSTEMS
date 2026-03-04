import React from 'react';
import { Shield, Lightbulb, Users, Award, Mail, Phone } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
export function AboutPage() {
  const values = [
  {
    icon: Shield,
    title: 'Security First',
    desc: 'We prioritize the safety and protection of our clients in Kenya with reliable, tested security systems and professional installation.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Constantly adopting the latest CCTV, biometric, and security technologies to provide modern solutions for Kenyan businesses.'
  },
  {
    icon: Users,
    title: 'Customer Focus',
    desc: 'Building lasting relationships with clients across Nairobi and Kenya through exceptional service, fair pricing, and reliable support.'
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    desc: 'Using only genuine, high-quality products from trusted brands like HikVision, Dahua, Tiandy, and UNV for every installation.'
  }];

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section
        className="relative py-24 bg-brand-navy overflow-hidden"
        aria-label="About ZETELC SYSTEMS security company in Kenya">

        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80"
            alt="ZETELC SYSTEMS professional security team in Nairobi Kenya"
            className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-brand-black/60"></div>
        </div>
        <div className="container-inner relative z-10 text-center px-4">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About ZETELC SYSTEMS — Kenya's Trusted Security Company
            </h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto">
              Your trusted partner for CCTV installation, electric fencing,
              biometric access control, and digitization solutions across
              Nairobi and Kenya.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story & Mission */}
      <section
        className="section-padding bg-brand-black"
        aria-label="ZETELC SYSTEMS company history and mission">

        <div className="container-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="right">
              <div>
                <h2 className="section-title">Our Story</h2>
                <div className="h-1 w-20 bg-brand-green rounded-full mb-6"></div>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Founded in Nairobi, Kenya, ZETELC SYSTEMS was established
                    with a clear mission: to bridge the gap between advanced
                    security technology and the growing needs of Kenyan
                    businesses, schools, and homeowners. We specialize in CCTV
                    camera installation, electric fence systems, biometric
                    access control, and comprehensive electrical services.
                  </p>
                  <p>
                    Over the past decade, we have grown from a small
                    installation team to one of Kenya's most trusted providers
                    of integrated security and digitization solutions. With over
                    500 successful installations across Nairobi, Kiambu,
                    Mombasa, Nakuru, and other regions, we understand the unique
                    security challenges facing Kenyan properties.
                  </p>
                  <p>
                    Whether it's installing CCTV surveillance cameras for a
                    warehouse, setting up electric perimeter fencing for a
                    residential estate, automating school bell systems, or
                    implementing biometric attendance tracking, our certified
                    technicians deliver professional results with high-quality
                    materials from brands like HikVision, Dahua, Tiandy, and
                    UNV.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <div className="space-y-6">
                <div className="card-base bg-brand-navy border-l-4 border-l-brand-green">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Our Mission
                  </h3>
                  <p className="text-brand-muted">
                    To provide cutting-edge CCTV, security, and digitization
                    solutions that protect and empower Kenyan homes, businesses,
                    and institutions — delivering peace of mind through reliable
                    technology, professional installation, and exceptional
                    after-sales support.
                  </p>
                </div>
                <div className="card-base bg-brand-navy border-l-4 border-l-blue-500">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Our Vision
                  </h3>
                  <p className="text-brand-muted">
                    To be East Africa's leading provider of integrated security
                    systems and digital solutions, recognized across Kenya for
                    our innovation, quality installations, competitive pricing,
                    and unwavering commitment to customer safety.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        className="section-padding bg-brand-navy border-y border-gray-800"
        aria-label="ZETELC SYSTEMS core values">

        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title">Our Core Values</h2>
              <p className="section-subtitle mx-auto mt-4">
                The principles that guide our work and relationships.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) =>
            <ScrollReveal key={index} delay={index * 0.1}>
                <div className="card-base text-center h-full hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 mx-auto bg-gray-900 rounded-full flex items-center justify-center mb-6">
                    <value.icon className="w-8 h-8 text-brand-green" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-brand-muted text-sm">{value.desc}</p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-brand-black">
        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title">Meet Our Team</h2>
              <p className="section-subtitle mx-auto mt-4">
                Dedicated professionals ready to serve you.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-md mx-auto">
            <ScrollReveal delay={0.2}>
              <div className="card-base overflow-hidden p-0 group">
                <div className="h-32 bg-gradient-to-r from-brand-navy to-gray-800 relative">
                  <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-4 border-brand-card bg-gray-800 flex items-center justify-center overflow-hidden">
                    {/* Placeholder for Avatar */}
                    <Users className="w-10 h-10 text-gray-500" />
                  </div>
                </div>
                <div className="pt-16 pb-8 px-6 text-center">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    Kipchirchir Dennis Ngeno
                  </h3>
                  <p className="text-brand-green font-medium mb-6">
                    Sales Person / Technician
                  </p>

                  <div className="space-y-3 text-sm">
                    <a
                      href="tel:0717170230"
                      className="flex items-center justify-center gap-2 text-brand-muted hover:text-white transition-colors">

                      <Phone className="w-4 h-4" />
                      0717 170 230 / 0716 098 646
                    </a>
                    <a
                      href="mailto:zetelcsystems@gmail.com"
                      className="flex items-center justify-center gap-2 text-brand-muted hover:text-white transition-colors">

                      <Mail className="w-4 h-4" />
                      zetelcsystems@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>);

}