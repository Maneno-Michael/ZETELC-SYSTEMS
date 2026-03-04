import React from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Bell,
  Fingerprint,
  Zap,
  Plug,
  PenTool,
  ArrowRight } from
'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
export function ServicesPage() {
  const services = [
  {
    id: 'cctv',
    icon: Camera,
    title: 'CCTV Camera Installation in Kenya',
    image:
    'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    desc: 'Professional CCTV camera installation for homes, offices, warehouses, and commercial properties across Nairobi and Kenya. We supply and install HD, 4K, and IP surveillance camera systems from top brands including HikVision, Dahua, Tiandy, and UNV with remote mobile viewing, night vision, and motion detection.',
    features: [
    'HD & 4K Resolution Cameras',
    'Infrared Night Vision',
    'Remote Mobile App Access',
    'Smart Motion Detection']

  },
  {
    id: 'bell',
    icon: Bell,
    title: 'Electric Bell Installation for Schools & Institutions',
    image:
    'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80',
    desc: 'Reliable automatic and manual electric bell systems for schools, colleges, factories, and churches in Kenya. Our programmable bell systems ensure accurate time management with customizable schedules for class periods, breaks, and shift changes.',
    features: [
    'Programmable Digital Timers',
    'Loud Industrial-Grade Sound',
    'Manual Override Option',
    'Weather-Resistant Hardware']

  },
  {
    id: 'biometric',
    icon: Fingerprint,
    title: 'Biometric Access Control & Time Attendance in Kenya',
    image:
    'https://images.unsplash.com/photo-1563986768609-322da13575f2?auto=format&fit=crop&w=800&q=80',
    desc: 'Advanced biometric access control and time-attendance systems for offices, factories, schools, and government institutions in Nairobi and across Kenya. We install fingerprint scanners, facial recognition devices, and RFID card readers with integrated attendance management software.',
    features: [
    'Fingerprint & Facial Recognition',
    'Automated Time & Attendance',
    'Payroll Software Integration',
    'Multi-Door Access Control']

  },
  {
    id: 'fence',
    icon: Zap,
    title: 'Electric Fence Installation in Nairobi & Kenya',
    image:
    'https://images.unsplash.com/photo-1590856029826-c7a73142bbcd?auto=format&fit=crop&w=800&q=80',
    desc: 'High-security electric fence installation for residential homes, commercial properties, industrial sites, and farms across Nairobi and Kenya. Our perimeter security fencing includes energizers, alarm integration, zone monitoring, and lightning protection — all compliant with Kenyan safety standards.',
    features: [
    'High Voltage Perimeter Deterrent',
    'Siren & SMS Alarm Integration',
    'Independent Zone Monitoring',
    'Wall-top & Free-standing Options']

  },
  {
    id: 'electrical',
    icon: Plug,
    title: 'Electrical Materials Supply in Kenya',
    image:
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    desc: 'Wholesale and retail supply of premium electrical materials for construction, renovation, and maintenance projects in Kenya. We stock quality cables, wires, switches, sockets, circuit breakers, distribution boards, and LED lighting from trusted manufacturers at competitive prices.',
    features: [
    'Certified Cables & Wires',
    'Modern Switches & Sockets',
    'MCB & RCD Circuit Breakers',
    'LED Lighting Solutions']

  },
  {
    id: 'supplies',
    icon: PenTool,
    title: 'Whiteboards & Office Supplies in Kenya',
    image:
    'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?auto=format&fit=crop&w=800&q=80',
    desc: 'Supply and professional installation of high-quality magnetic whiteboards, notice boards, pin boards, and projector screens for schools, colleges, and offices across Kenya. We provide durable materials suitable for heavy daily use in educational and corporate environments.',
    features: [
    'Magnetic & Non-Magnetic Whiteboards',
    'Cork & Felt Notice Boards',
    'Manual & Electric Projector Screens',
    'Professional Wall Mounting']

  }];

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section
        className="relative py-24 bg-brand-navy overflow-hidden"
        aria-label="ZETELC SYSTEMS professional security services in Kenya">

        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80"
            alt="Professional security and technology services in Nairobi Kenya"
            className="w-full h-full object-cover" />

        </div>
        <div className="container-inner relative z-10 text-center px-4">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Security & Digitization Services in Kenya
            </h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto">
              Professional CCTV installation, electric fence systems, biometric
              access control, and electrical services across Nairobi and Kenya.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-brand-black min-h-screen">
        <div className="container-inner">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) =>
            <ScrollReveal key={service.id} delay={index * 0.1}>
                <div
                id={service.id}
                className="card-base h-full flex flex-col group overflow-hidden p-0 scroll-mt-28">

                  {/* Service Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                    src={service.image}
                    alt={`${service.title} - ZETELC SYSTEMS professional service in Nairobi Kenya`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                    <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-brand-card/40 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-brand-black/80 border border-gray-700 flex items-center justify-center backdrop-blur-sm">
                      <service.icon className="w-6 h-6 text-brand-green" />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-4">
                      <h2 className="text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h2>
                      <div className="h-1 w-12 bg-brand-green rounded-full"></div>
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed flex-grow">
                      {service.desc}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                        Key Features
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, i) =>
                      <li
                        key={i}
                        className="flex items-center text-sm text-brand-muted">

                            <span className="w-1.5 h-1.5 rounded-full bg-brand-green mr-2 shrink-0"></span>
                            {feature}
                          </li>
                      )}
                      </ul>
                    </div>

                    <div className="mt-auto pt-6 border-t border-gray-800 flex gap-3">
                      <Link
                      to={`/services/${service.id}`}
                      className="btn-outline flex-1 justify-center group-hover:bg-brand-green group-hover:text-white">

                        Learn More
                      </Link>
                      <Link
                      to={`/contact?service=${service.id}`}
                      className="btn-primary flex-1 justify-center">

                        Request
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>
    </PageTransition>);

}