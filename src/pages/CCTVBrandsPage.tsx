import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Eye, Cpu, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
export function CCTVBrandsPage() {
  const brands = [
  {
    id: 'tiandy',
    name: 'TIANDY',
    icon: Cpu,
    tagline: 'AI-Powered CCTV Cameras',
    image:
    'https://images.unsplash.com/photo-1609743522653-52354461eb27?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Tiandy AI-powered dome CCTV camera with starlight technology',
    desc: 'Tiandy is a leading global CCTV manufacturer offering AI-powered surveillance cameras with smart analytics, super starlight technology for full-color night vision, and cost-effective security solutions. ZETELC SYSTEMS supplies and installs Tiandy cameras across Nairobi and Kenya for homes, offices, and commercial properties.',
    features: [
    'Super Starlight Night Vision',
    'AI-Powered Smart Analytics',
    'Intelligent Early Warning',
    'Affordable Security Solutions'],

    color: 'from-blue-600 to-cyan-500'
  },
  {
    id: 'unv',
    name: 'UNV (OWLVIEW)',
    icon: Eye,
    tagline: 'Reliable IP Surveillance Systems',
    image:
    'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'UNV Uniview IP bullet camera with ColorHunter technology',
    desc: 'Uniview (UNV) provides comprehensive IP video surveillance solutions known for exceptional reliability, ColorHunter low-light performance, and user-friendly interfaces. Perfect for small businesses and large enterprises in Kenya looking for dependable CCTV camera systems with remote viewing.',
    features: [
    'Ultra 265 Video Compression',
    'ColorHunter Night Technology',
    'Smart Intrusion Prevention',
    'Enterprise-Grade Reliability'],

    color: 'from-indigo-600 to-blue-500'
  },
  {
    id: 'dahua',
    name: 'DAHUA',
    icon: Globe,
    tagline: 'Smart IoT Security Solutions',
    image:
    'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80',
    imageAlt:
    'Dahua WizSense outdoor surveillance camera with active deterrence',
    desc: 'Dahua Technology is a world-leading video surveillance and smart IoT solution provider. Their WizSense AI technology, full-color surveillance, and active deterrence features make Dahua cameras ideal for comprehensive security installations in Kenya — from residential homes to industrial facilities.',
    features: [
    'WizSense AI Technology',
    'Full-color 24/7 Surveillance',
    'Active Deterrence Cameras',
    'Seamless System Integration'],

    color: 'from-red-600 to-orange-500'
  },
  {
    id: 'hikvision',
    name: 'HikVision',
    icon: Shield,
    tagline: "World's #1 CCTV Brand",
    image:
    'https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'HikVision AcuSense turret camera with ColorVu night vision',
    desc: "HikVision is the world's largest supplier of video surveillance products, trusted by millions globally. With AcuSense AI, ColorVu 24/7 color imaging, and the most comprehensive product range available, HikVision cameras are the top choice for security installations across Nairobi and Kenya.",
    features: [
    'AcuSense AI Detection',
    'ColorVu 24/7 Color Imaging',
    'Deep Learning Algorithms',
    'Largest Product Ecosystem'],

    color: 'from-red-700 to-red-500'
  }];

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section
        className="relative py-24 bg-brand-navy overflow-hidden"
        aria-label="CCTV camera brands available in Kenya from ZETELC SYSTEMS">

        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-green/20 via-transparent to-transparent"></div>
        </div>
        <div className="container-inner relative z-10 text-center px-4">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              CCTV Camera Brands We Install in Kenya
            </h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto">
              We supply and install CCTV cameras from the world's leading
              surveillance brands — TIANDY, UNV, DAHUA, and HikVision — across
              Nairobi and Kenya.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="section-padding bg-brand-black min-h-screen">
        <div className="container-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {brands.map((brand, index) =>
            <ScrollReveal key={brand.id} delay={index * 0.1}>
                <div className="card-base h-full flex flex-col group hover:border-brand-green/50 transition-colors duration-500 relative overflow-hidden p-0">
                  {/* Subtle background gradient on hover */}
                  <div
                  className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-5 rounded-full blur-3xl transition-opacity duration-500 -mr-20 -mt-20`}>
                </div>

                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                    src={brand.image}
                    alt={brand.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                    <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-brand-card/50 to-transparent"></div>
                    <div
                    className={`absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r ${brand.color} text-white text-xs font-bold uppercase tracking-wider`}>

                      {brand.name}
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col h-full p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center">
                          <brand.icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-black text-white tracking-tight">
                            {brand.name}
                          </h2>
                          <p className="text-sm font-medium text-brand-green">
                            {brand.tagline}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-8 leading-relaxed">
                      {brand.desc}
                    </p>

                    <div className="mb-8 flex-grow">
                      <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
                        Key Technologies
                      </h4>
                      <ul className="space-y-3">
                        {brand.features.map((feature, i) =>
                      <li
                        key={i}
                        className="flex items-start text-brand-muted">

                            <CheckCircle2 className="w-5 h-5 text-brand-green mr-3 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                      )}
                      </ul>
                    </div>

                    <div className="mt-auto pt-6">
                      <Link
                      to={`/contact?brand=${brand.id}`}
                      className="btn-primary w-full">

                        Request This Brand
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="mt-16 bg-brand-navy border border-gray-800 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Not sure which CCTV brand is right for your property?
              </h3>
              <p className="text-brand-muted mb-6 max-w-2xl mx-auto">
                Our certified technicians in Nairobi can assess your property
                and security requirements to recommend the perfect CCTV camera
                system that fits your needs and budget. Free site survey
                available.
              </p>
              <Link to="/contact" className="btn-outline inline-flex">
                Get Expert Advice
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>);

}