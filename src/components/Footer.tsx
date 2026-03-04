import React from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin } from
'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-brand-navy pt-16 pb-8 border-t border-gray-800">
      <div className="container-inner px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 inline-block">
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider text-white leading-tight">
                  ZETELC
                </span>
                <span className="text-xs font-medium text-brand-green tracking-[0.2em] leading-tight">
                  SYSTEMS
                </span>
              </div>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed">
              A solution to your digitization & Security needs. We provide
              cutting-edge installations and supplies across Kenya.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="text-brand-muted hover:text-brand-green transition-colors"
                aria-label="Facebook">

                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-brand-muted hover:text-brand-green transition-colors"
                aria-label="Twitter">

                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-brand-muted hover:text-brand-green transition-colors"
                aria-label="Instagram">

                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-brand-muted hover:text-brand-green transition-colors"
                aria-label="LinkedIn">

                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-green rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/brands"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  CCTV Brands
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-green rounded-full"></span>
              Our Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/services/cctv"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  CCTV Installation
                </Link>
              </li>
              <li>
                <Link
                  to="/services/fence"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  Electric Fencing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/biometric"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  Biometric Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/services/electrical"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  Electrical Supplies
                </Link>
              </li>
              <li>
                <Link
                  to="/services/bell"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  Electric Bells
                </Link>
              </li>
              <li>
                <Link
                  to="/services/supplies"
                  className="text-brand-muted hover:text-brand-green transition-colors text-sm">

                  General Supplies
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-green rounded-full"></span>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a
                    href="tel:0717170230"
                    className="text-brand-muted hover:text-white transition-colors text-sm">

                    0717 170 230
                  </a>
                  <a
                    href="tel:0716098646"
                    className="text-brand-muted hover:text-white transition-colors text-sm">

                    0716 098 646
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <a
                  href="mailto:zetelcsystems@gmail.com"
                  className="text-brand-muted hover:text-white transition-colors text-sm break-all">

                  zetelcsystems@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <span className="text-brand-muted text-sm">Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-muted text-sm text-center md:text-left">
            &copy; {currentYear} ZETELC SYSTEMS. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-brand-muted">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}