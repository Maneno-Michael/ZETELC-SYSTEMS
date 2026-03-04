import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Camera,
  Bell,
  Fingerprint,
  Zap,
  Plug,
  PenTool,
  ArrowRight,
  ShieldCheck,
  Star,
  Quote } from
'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
// Counter Component
const AnimatedCounter = ({ end, suffix = '', duration = 2 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5
  });
  useEffect(() => {
    if (inView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);
  return (
    <div
      ref={ref}
      className="text-4xl md:text-5xl font-bold text-brand-green mb-2">

      {count}
      {suffix}
    </div>);

};
export function HomePage() {
  const services = [
  {
    id: 'cctv',
    icon: Camera,
    title: 'CCTV Camera Installation',
    desc: 'Professional CCTV installation in Nairobi and across Kenya. HD & 4K surveillance cameras with remote mobile viewing.'
  },
  {
    id: 'bell',
    icon: Bell,
    title: 'Electric Bell Systems',
    desc: 'Automatic and manual electric bell installation for schools, factories, and institutions in Kenya.'
  },
  {
    id: 'biometric',
    icon: Fingerprint,
    title: 'Biometric Access Control',
    desc: 'Fingerprint and facial recognition systems for secure access control and time attendance in Kenya.'
  },
  {
    id: 'fence',
    icon: Zap,
    title: 'Electric Fence Installation',
    desc: 'High-security electric fence installation for homes, businesses, and industrial properties in Nairobi.'
  },
  {
    id: 'electrical',
    icon: Plug,
    title: 'Electrical Materials Supply',
    desc: 'Wholesale and retail supply of quality electrical materials, cables, switches, and lighting in Kenya.'
  },
  {
    id: 'supplies',
    icon: PenTool,
    title: 'Whiteboards & Office Supplies',
    desc: 'Quality whiteboards, notice boards, and projector screens for schools and offices across Kenya.'
  }];

  const testimonials = [
  {
    name: 'James O.',
    role: 'Business Owner, Nairobi',
    text: 'ZETELC SYSTEMS installed CCTV cameras in our warehouse in Nairobi. Professional, fast, and the surveillance quality is outstanding. Highly recommend their security services.'
  },
  {
    name: 'Sarah M.',
    role: 'School Principal, Kiambu',
    text: 'The automatic bell system and biometric access control for staff has transformed how our school operates. ZETELC delivered excellent service.'
  },
  {
    name: 'David K.',
    role: 'Homeowner, Karen',
    text: 'Excellent electric fence installation around our property. The ZETELC team was professional and thorough. I feel much safer now.'
  }];

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden pt-0 -mt-20"
        aria-label="ZETELC SYSTEMS - CCTV Installation and Security Solutions in Kenya">

        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1920&q=80"
            alt="Security technician installing CCTV camera system in Kenya"
            className="w-full h-full object-cover object-center" />

          <div className="absolute inset-0 bg-brand-black/80 bg-gradient-to-t from-brand-black via-brand-black/70 to-transparent"></div>
        </div>

        <div className="container-inner relative z-10 px-4 md:px-8 mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text Content */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.8,
                delay: 0.2
              }}>

              <span className="inline-block py-1 px-3 rounded-full bg-brand-green/20 text-brand-green border border-brand-green/30 text-sm font-medium mb-6">
                Trusted Security & Digitization Company in Kenya
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Professional CCTV Installation & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
                  Security Solutions in Kenya
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-xl mb-10 leading-relaxed">
                ZETELC SYSTEMS is Nairobi's leading provider of CCTV camera
                installation, electric fence systems, biometric access control,
                and professional electrical services for homes and businesses
                across Kenya.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Link to="/contact" className="btn-primary w-full sm:w-auto">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:0717170230"
                  className="btn-outline w-full sm:w-auto">

                  Call Us Now
                </a>
              </div>
            </motion.div>

            {/* Right — Hero Image */}
            <motion.div
              initial={{
                opacity: 0,
                x: 40
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                duration: 0.8,
                delay: 0.5
              }}
              className="hidden lg:block">

              <div className="relative">
                {/* Main image */}
                <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl shadow-brand-green/5">
                  <img
                    src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80"
                    alt="CCTV surveillance camera installed on building exterior by ZETELC SYSTEMS"
                    className="w-full h-[420px] object-cover" />

                </div>
                {/* Floating accent card */}
                <div className="absolute -bottom-6 -left-6 bg-brand-card border border-gray-800 rounded-xl p-4 shadow-xl backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-brand-green/20 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-brand-green" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">500+</p>
                      <p className="text-brand-muted text-xs">
                        Security Installations in Kenya
                      </p>
                    </div>
                  </div>
                </div>
                {/* Green glow accent */}
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section
        className="bg-brand-navy py-16 border-y border-gray-800 relative z-20"
        aria-label="ZETELC SYSTEMS achievements and experience">

        <div className="container-inner px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-800">
            <ScrollReveal delay={0.1}>
              <div className="py-4">
                <AnimatedCounter end={500} suffix="+" />
                <p className="text-brand-muted font-medium uppercase tracking-wider text-sm">
                  Installations
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="py-4">
                <AnimatedCounter end={10} suffix="+" />
                <p className="text-brand-muted font-medium uppercase tracking-wider text-sm">
                  Years Experience
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="py-4">
                <AnimatedCounter end={200} suffix="+" />
                <p className="text-brand-muted font-medium uppercase tracking-wider text-sm">
                  Happy Clients
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section
        className="section-padding bg-brand-black"
        aria-label="Security and digitization services offered in Kenya">

        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title inline-block relative">
                Security & Digitization Services in Kenya
                <span className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-brand-green rounded-full"></span>
              </h2>
              <p className="section-subtitle mx-auto mt-6">
                From CCTV camera installation to electric fence systems and
                biometric access control — comprehensive security solutions
                tailored for Kenyan homes and businesses.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) =>
            <ScrollReveal key={index} delay={index * 0.1}>
                <Link to={`/services/${service.id}`} className="block h-full">
                  <div className="card-base card-hover h-full flex flex-col group">
                    <div className="w-14 h-14 rounded-lg bg-brand-navy border border-gray-800 flex items-center justify-center mb-6 group-hover:bg-brand-green/10 group-hover:border-brand-green/30 transition-colors">
                      <service.icon className="w-7 h-7 text-brand-green" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-brand-muted flex-grow">{service.desc}</p>
                    <div className="mt-6 flex items-center text-brand-green font-medium text-sm">
                      Learn more{' '}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            )}
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className="btn-outline inline-flex">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* BRANDS STRIP */}
      <section
        className="py-12 bg-brand-navy border-y border-gray-800 overflow-hidden"
        aria-label="CCTV camera brands supplied by ZETELC SYSTEMS in Kenya">

        <div className="container-inner px-4 md:px-8 mb-8 text-center">
          <h3 className="text-sm font-bold text-brand-muted uppercase tracking-widest">
            Trusted CCTV Brands We Install in Kenya
          </h3>
        </div>
        <div className="relative w-full flex overflow-hidden">
          {/* Scrolling container */}
          <div className="flex animate-scroll-left whitespace-nowrap items-center gap-16 md:gap-32 px-8">
            {/* Duplicate list for seamless loop */}
            {[...Array(2)].map((_, i) =>
            <div key={i} className="flex items-center gap-16 md:gap-32">
                <div className="text-2xl md:text-4xl font-black text-gray-700 hover:text-white transition-colors cursor-default">
                  TIANDY
                </div>
                <div className="text-2xl md:text-4xl font-black text-gray-700 hover:text-white transition-colors cursor-default">
                  UNV{' '}
                  <span className="text-sm md:text-lg font-medium tracking-normal">
                    (OWLVIEW)
                  </span>
                </div>
                <div className="text-2xl md:text-4xl font-black text-gray-700 hover:text-white transition-colors cursor-default">
                  DAHUA
                </div>
                <div className="text-2xl md:text-4xl font-black text-gray-700 hover:text-white transition-colors cursor-default">
                  HikVision
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        className="section-padding bg-brand-black"
        aria-label="Customer reviews of ZETELC SYSTEMS security services">

        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title inline-block relative">
                What Our Clients in Kenya Say
                <span className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-brand-green rounded-full"></span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) =>
            <ScrollReveal key={index} delay={index * 0.2}>
                <div className="card-base relative pt-10">
                  <div className="absolute -top-5 left-6 w-10 h-10 bg-brand-green rounded-full flex items-center justify-center shadow-lg shadow-brand-green/20">
                    <Quote className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) =>
                  <Star
                    key={i}
                    className="w-4 h-4 fill-brand-green text-brand-green" />

                  )}
                  </div>
                  <p className="text-gray-300 mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t border-gray-800 pt-4">
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-brand-muted">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>
    </PageTransition>);

}