import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Camera,
  Bell,
  Fingerprint,
  Zap,
  Plug,
  PenTool,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Phone,
  Shield,
  Clock,
  Wrench } from
'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
interface ServiceData {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  heroImage: string;
  description: string[];
  gallery: {
    src: string;
    alt: string;
  }[];
  features: {
    title: string;
    desc: string;
  }[];
  process: {
    step: number;
    title: string;
    desc: string;
  }[];
}
const servicesData: Record<string, ServiceData> = {
  cctv: {
    id: 'cctv',
    icon: Camera,
    title: 'CCTV Camera Installation',
    tagline: 'Professional surveillance solutions for total peace of mind',
    heroImage:
    'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1920&q=80',
    description: [
    'At ZETELC SYSTEMS, we provide end-to-end CCTV camera installation services for homes, businesses, warehouses, schools, and industrial facilities across Kenya. Our team of certified technicians ensures every camera is positioned for maximum coverage and optimal image quality.',
    'We work with world-leading brands including TIANDY, UNV (OWLVIEW), DAHUA, and HikVision to deliver HD and 4K surveillance systems with crystal-clear footage day and night. Every installation includes remote viewing setup so you can monitor your property from your phone, tablet, or computer — anywhere in the world.',
    'From single-camera home setups to multi-site enterprise deployments with centralized monitoring, we design custom solutions that fit your security needs and budget.'],

    gallery: [
    {
      src: 'https://images.unsplash.com/photo-1609743522653-52354461eb27?auto=format&fit=crop&w=800&q=80',
      alt: 'Dome CCTV security camera mounted on ceiling'
    },
    {
      src: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80',
      alt: 'Outdoor bullet CCTV camera on building wall'
    },
    {
      src: 'https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&w=800&q=80',
      alt: 'CCTV monitoring screens showing live surveillance feeds'
    }],

    features: [
    {
      title: 'HD & 4K Resolution',
      desc: 'Crystal-clear footage with high-definition and ultra-HD camera options for detailed identification.'
    },
    {
      title: 'Night Vision',
      desc: 'Advanced infrared and starlight technology for full-color or clear black-and-white footage in complete darkness.'
    },
    {
      title: 'Remote Mobile Access',
      desc: 'View live feeds and playback recordings from anywhere using your smartphone, tablet, or computer.'
    },
    {
      title: 'Motion Detection & Alerts',
      desc: 'Smart motion-triggered recording with instant push notifications sent directly to your phone.'
    },
    {
      title: 'Weatherproof Cameras',
      desc: 'IP66/IP67 rated outdoor cameras built to withstand rain, dust, and extreme temperatures.'
    },
    {
      title: 'Cloud & Local Storage',
      desc: 'Flexible recording options with NVR/DVR local storage and optional cloud backup for critical footage.'
    }],

    process: [
    {
      step: 1,
      title: 'Site Survey',
      desc: 'Our technician visits your property to assess security needs, identify blind spots, and plan camera placement.'
    },
    {
      step: 2,
      title: 'System Design',
      desc: 'We design a custom surveillance layout with the right cameras, recording equipment, and network setup.'
    },
    {
      step: 3,
      title: 'Professional Installation',
      desc: 'Clean, concealed cabling and secure camera mounting by our experienced installation team.'
    },
    {
      step: 4,
      title: 'Configuration & Training',
      desc: 'Full system setup including remote access, motion zones, and a walkthrough so you know how to use everything.'
    }]

  },
  bell: {
    id: 'bell',
    icon: Bell,
    title: 'Electric Bell Systems',
    tagline: 'Automated and manual bell solutions for institutions',
    heroImage:
    'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1920&q=80',
    description: [
    'ZETELC SYSTEMS supplies and installs both manual and fully automatic electric bell systems for schools, colleges, factories, churches, and other institutions across Kenya.',
    'Our automatic bell systems can be programmed with custom schedules — class periods, break times, shift changes — eliminating the need for manual ringing and ensuring perfect punctuality every day. The systems are reliable, loud, and built for years of continuous use.',
    'We also provide manual bell systems for smaller institutions, complete with durable hardware and professional wiring for safe, long-lasting operation.'],

    gallery: [
    {
      src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
      alt: 'School hallway where electric bell system is installed'
    },
    {
      src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
      alt: 'Students in classroom with automated bell schedule'
    },
    {
      src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      alt: 'School building exterior with bell system'
    }],

    features: [
    {
      title: 'Programmable Timers',
      desc: 'Set custom bell schedules for class periods, breaks, and shifts with minute-level precision.'
    },
    {
      title: 'Loud & Clear Sound',
      desc: 'Industrial-grade bells audible across large campuses, factories, and multi-story buildings.'
    },
    {
      title: 'Manual Override',
      desc: 'Instant manual control for emergencies, assemblies, or schedule changes at the press of a button.'
    },
    {
      title: 'Durable Hardware',
      desc: 'Weather-resistant, heavy-duty components designed for years of reliable daily operation.'
    },
    {
      title: 'Multiple Zone Support',
      desc: 'Ring different bells in different zones or buildings from a single control unit.'
    },
    {
      title: 'Battery Backup',
      desc: 'Built-in backup power ensures your bell schedule continues even during power outages.'
    }],

    process: [
    {
      step: 1,
      title: 'Needs Assessment',
      desc: 'We discuss your schedule requirements, building layout, and number of bell points needed.'
    },
    {
      step: 2,
      title: 'System Selection',
      desc: "We recommend the right system — manual, automatic, or hybrid — based on your institution's needs."
    },
    {
      step: 3,
      title: 'Installation & Wiring',
      desc: 'Professional installation with concealed wiring and secure mounting of all bell units.'
    },
    {
      step: 4,
      title: 'Programming & Handover',
      desc: 'We program your full schedule, test every zone, and train your staff on operation and adjustments.'
    }]

  },
  biometric: {
    id: 'biometric',
    icon: Fingerprint,
    title: 'Biometric Hardware & Software',
    tagline: 'Advanced access control and attendance management',
    heroImage:
    'https://images.unsplash.com/photo-1563986768609-322da13575f2?auto=format&fit=crop&w=1920&q=80',
    description: [
    'ZETELC SYSTEMS provides cutting-edge biometric solutions for access control and time-attendance management. Our systems use fingerprint scanning, facial recognition, and RFID card technology to secure your premises and streamline workforce management.',
    'Whether you need to control who enters your building, track employee clock-in/clock-out times, or integrate attendance data with your payroll system, we have the hardware and software to make it happen seamlessly.',
    'Our biometric solutions are trusted by offices, factories, schools, hospitals, and government institutions across Kenya for their accuracy, speed, and reliability.'],

    gallery: [
    {
      src: 'https://images.unsplash.com/photo-1585079542156-2755d9c8a094?auto=format&fit=crop&w=800&q=80',
      alt: 'Fingerprint biometric scanner for access control'
    },
    {
      src: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80',
      alt: 'Biometric software dashboard and management system'
    },
    {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      alt: 'Digital attendance tracking and reporting interface'
    }],

    features: [
    {
      title: 'Fingerprint Recognition',
      desc: 'Fast, accurate fingerprint scanning with anti-spoofing technology for secure identification.'
    },
    {
      title: 'Facial Recognition',
      desc: 'Contactless face-based authentication — ideal for high-traffic areas and hygiene-sensitive environments.'
    },
    {
      title: 'Time & Attendance Tracking',
      desc: 'Automated clock-in/out records with detailed reports, late alerts, and overtime calculations.'
    },
    {
      title: 'Payroll Integration',
      desc: 'Export attendance data directly to your payroll software for accurate, hassle-free salary processing.'
    },
    {
      title: 'Multi-Door Access Control',
      desc: 'Manage access permissions for multiple doors, floors, or buildings from a single dashboard.'
    },
    {
      title: 'Cloud Management',
      desc: 'Monitor and manage all devices remotely via web-based software — no on-site server required.'
    }],

    process: [
    {
      step: 1,
      title: 'Consultation',
      desc: 'We assess your access control needs, number of users, and integration requirements.'
    },
    {
      step: 2,
      title: 'Hardware Selection',
      desc: 'We recommend the right biometric devices — fingerprint, facial, RFID, or combination units.'
    },
    {
      step: 3,
      title: 'Installation & Setup',
      desc: 'Professional mounting, wiring, and software configuration for all devices and access points.'
    },
    {
      step: 4,
      title: 'Enrollment & Training',
      desc: 'We enroll all users, configure permissions, and train your admin team on the management software.'
    }]

  },
  fence: {
    id: 'fence',
    icon: Zap,
    title: 'Electric Fence Installation',
    tagline: 'High-security perimeter protection for your property',
    heroImage:
    'https://images.unsplash.com/photo-1590856029826-c7a73142bbcd?auto=format&fit=crop&w=1920&q=80',
    description: [
    'ZETELC SYSTEMS installs high-voltage electric fence systems that provide a powerful deterrent against intruders. Our electric fences are designed to protect residential compounds, commercial properties, industrial sites, and agricultural land across Kenya.',
    'Every installation is compliant with safety standards and includes energizers, alarm systems, and warning signage. Our fences can be installed on walls, standalone posts, or as additions to existing perimeter barriers.',
    "We use quality components that withstand Kenya's varied weather conditions, and our alarm integration ensures you're immediately notified of any tampering or breach attempt."],

    gallery: [
    {
      src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
      alt: 'Residential property with perimeter fence security'
    },
    {
      src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      alt: 'Commercial building with electric fence perimeter protection'
    },
    {
      src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
      alt: 'Secured property with wall-top electric fencing'
    }],

    features: [
    {
      title: 'High Voltage Deterrent',
      desc: 'Non-lethal but powerful electric shock that effectively deters intruders from attempting entry.'
    },
    {
      title: 'Alarm Integration',
      desc: 'Instant siren and notification alerts when the fence is touched, cut, or tampered with.'
    },
    {
      title: 'Zone Monitoring',
      desc: 'Divide your perimeter into independent zones to pinpoint exactly where a breach occurs.'
    },
    {
      title: 'Wall-top & Free-standing',
      desc: 'Flexible installation options — mounted on existing walls or as standalone perimeter fencing.'
    },
    {
      title: 'Lightning Protection',
      desc: 'Built-in surge protection to safeguard the system and your property during storms.'
    },
    {
      title: 'Battery Backup',
      desc: 'Continues operating during power outages with automatic switchover to backup battery.'
    }],

    process: [
    {
      step: 1,
      title: 'Property Survey',
      desc: 'We measure your perimeter, assess terrain, and identify the best fence routing and gate points.'
    },
    {
      step: 2,
      title: 'System Design',
      desc: 'Custom fence layout with zone planning, energizer sizing, and alarm integration specifications.'
    },
    {
      step: 3,
      title: 'Installation',
      desc: 'Professional post mounting, wire stringing, energizer setup, and alarm connection by our team.'
    },
    {
      step: 4,
      title: 'Testing & Commissioning',
      desc: 'Full system testing, voltage verification on every zone, and handover with operation training.'
    }]

  },
  electrical: {
    id: 'electrical',
    icon: Plug,
    title: 'Electrical Materials Supply',
    tagline: 'Premium electrical components for every project',
    heroImage:
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1920&q=80',
    description: [
    'ZETELC SYSTEMS is your trusted supplier of high-quality electrical materials for construction, renovation, and maintenance projects. We stock a comprehensive range of products from reputable manufacturers.',
    "Whether you're an electrician, contractor, or property owner, we supply everything from cables and wires to switches, sockets, circuit breakers, distribution boards, and lighting fixtures — all at competitive prices.",
    'We serve both wholesale and retail customers, with reliable delivery across Nairobi and other major towns in Kenya. Our team can also advise on the right materials for your specific project requirements.'],

    gallery: [
    {
      src: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80',
      alt: 'Electrician working with cables and wiring'
    },
    {
      src: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80',
      alt: 'Electrical cables, wires, and components'
    },
    {
      src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80',
      alt: 'Circuit breaker panel and distribution board'
    }],

    features: [
    {
      title: 'Quality Cables & Wires',
      desc: 'Certified copper and aluminium cables in all gauges for residential, commercial, and industrial wiring.'
    },
    {
      title: 'Switches & Sockets',
      desc: 'Modern, durable switches and socket outlets from trusted brands in various styles and finishes.'
    },
    {
      title: 'Circuit Breakers & Boards',
      desc: 'MCBs, RCDs, and distribution boards for safe, code-compliant electrical installations.'
    },
    {
      title: 'Lighting Solutions',
      desc: 'LED panels, bulbs, floodlights, and decorative fixtures for indoor and outdoor applications.'
    },
    {
      title: 'Conduits & Trunking',
      desc: 'PVC conduits, trunking, and cable management accessories for neat, protected wiring runs.'
    },
    {
      title: 'Wholesale Pricing',
      desc: 'Competitive bulk pricing for contractors and large projects with reliable stock availability.'
    }],

    process: [
    {
      step: 1,
      title: 'Requirements Review',
      desc: "Share your project specs or materials list and we'll confirm availability and pricing."
    },
    {
      step: 2,
      title: 'Quotation',
      desc: 'We provide a detailed quote with competitive pricing, especially for bulk and project orders.'
    },
    {
      step: 3,
      title: 'Order & Delivery',
      desc: "Confirm your order and we'll prepare and deliver to your site or arrange pickup."
    },
    {
      step: 4,
      title: 'Technical Support',
      desc: 'Our team is available to advise on material selection and specifications for your project.'
    }]

  },
  supplies: {
    id: 'supplies',
    icon: PenTool,
    title: 'Whiteboard & General Supplies',
    tagline: 'Quality boards and supplies for schools and offices',
    heroImage:
    'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?auto=format&fit=crop&w=1920&q=80',
    description: [
    'ZETELC SYSTEMS supplies and installs high-quality whiteboards, notice boards, pin boards, and projector screens for schools, colleges, offices, and conference rooms across Kenya.',
    'Our whiteboards come in various sizes — from small office boards to large classroom wall-mounted boards — with options for magnetic and non-magnetic surfaces. We also supply markers, erasers, and all related accessories.',
    'Beyond boards, we provide general office and school supplies including projector screens, flip chart stands, and display materials. Every product is selected for durability and value, suitable for heavy daily use in educational and corporate environments.'],

    gallery: [
    {
      src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      alt: 'Teacher using whiteboard in classroom lecture'
    },
    {
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
      alt: 'Office meeting room with whiteboard and projector screen'
    },
    {
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      alt: 'Conference room with presentation board setup'
    }],

    features: [
    {
      title: 'Magnetic Whiteboards',
      desc: 'High-quality magnetic surface boards for writing and displaying documents with magnets.'
    },
    {
      title: 'Notice & Pin Boards',
      desc: 'Cork and felt notice boards in various sizes for announcements and information display.'
    },
    {
      title: 'Projector Screens',
      desc: 'Manual and electric projector screens for classrooms, boardrooms, and auditoriums.'
    },
    {
      title: 'Wall Mounting Service',
      desc: 'Professional installation and secure wall mounting included with every board purchase.'
    },
    {
      title: 'Custom Sizes',
      desc: 'We can source custom-sized boards to fit your specific wall space and requirements.'
    },
    {
      title: 'Accessories & Supplies',
      desc: 'Markers, erasers, magnets, flip chart pads, and all related consumables available.'
    }],

    process: [
    {
      step: 1,
      title: 'Size & Type Selection',
      desc: "Tell us your room dimensions and usage needs — we'll recommend the right board type and size."
    },
    {
      step: 2,
      title: 'Quotation',
      desc: 'We provide pricing for the boards, mounting hardware, and installation service.'
    },
    {
      step: 3,
      title: 'Delivery & Installation',
      desc: 'We deliver to your location and professionally mount all boards at the correct height.'
    },
    {
      step: 4,
      title: 'Accessories Setup',
      desc: 'We supply markers, erasers, and any additional accessories you need to get started.'
    }]

  }
};
export function ServiceDetailPage() {
  const { serviceId } = useParams<{
    serviceId: string;
  }>();
  const service = serviceId ? servicesData[serviceId] : null;
  if (!service) {
    return <Navigate to="/services" replace />;
  }
  const Icon = service.icon;
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={service.heroImage}
            alt={service.title}
            className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-brand-black/80 bg-gradient-to-t from-brand-black via-brand-black/70 to-brand-black/50"></div>
        </div>
        <div className="container-inner relative z-10 px-4 md:px-8">
          <ScrollReveal>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-green transition-colors text-sm mb-8">

              <ArrowLeft className="w-4 h-4" />
              Back to All Services
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-brand-green/20 border border-brand-green/30 flex items-center justify-center">
                <Icon className="w-8 h-8 text-brand-green" />
              </div>
              <div>
                <h1 className="text-3xl md:text-5xl font-bold text-white">
                  {service.title}
                </h1>
                <p className="text-brand-green font-medium mt-1">
                  {service.tagline}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Description + Gallery */}
      <section className="section-padding bg-brand-black">
        <div className="container-inner">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Text */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-white mb-6">Overview</h2>
                <div className="space-y-4">
                  {service.description.map((paragraph, i) =>
                  <p key={i} className="text-gray-300 leading-relaxed">
                      {paragraph}
                    </p>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Gallery */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.2}>
                <div className="grid grid-cols-1 gap-4">
                  {service.gallery.map((img, i) =>
                  <div
                    key={i}
                    className={`rounded-xl overflow-hidden border border-gray-800 ${i === 0 ? 'h-48' : 'h-36'}`}>

                      <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />

                    </div>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-brand-navy border-y border-gray-800">
        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title inline-block relative">
                What's Included
                <span className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-brand-green rounded-full"></span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, i) =>
            <ScrollReveal key={i} delay={i * 0.1}>
                <div className="card-base h-full">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-brand-muted text-sm leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-brand-black">
        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title inline-block relative">
                How It Works
                <span className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-brand-green rounded-full"></span>
              </h2>
              <p className="section-subtitle mx-auto mt-4">
                Our simple, professional process from enquiry to completion.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, i) =>
            <ScrollReveal key={i} delay={i * 0.15}>
                <div className="relative h-full">
                  {/* Connector line */}
                  {i < service.process.length - 1 &&
                <div className="hidden lg:block absolute top-8 left-[calc(100%+0.25rem)] w-[calc(100%-2rem)] h-px bg-gray-800 z-0"></div>
                }
                  <div className="card-base h-full text-center relative z-10">
                    <div className="w-14 h-14 mx-auto rounded-full bg-brand-green/10 border-2 border-brand-green flex items-center justify-center mb-4">
                      <span className="text-xl font-bold text-brand-green">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-brand-muted text-sm">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-navy border-t border-gray-800">
        <div className="container-inner">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <Shield className="w-12 h-12 text-brand-green mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-brand-muted mb-8 text-lg">
                Contact us today for a free consultation and quote on{' '}
                {service.title.toLowerCase()}. Our team is ready to help.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to={`/contact?service=${service.id}`}
                  className="btn-primary w-full sm:w-auto">

                  Get a Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:0717170230"
                  className="btn-outline w-full sm:w-auto">

                  <Phone className="w-5 h-5" />
                  Call 0717 170 230
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>);

}