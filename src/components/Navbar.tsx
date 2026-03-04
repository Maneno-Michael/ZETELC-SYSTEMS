import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const navLinks = [
{
  name: 'Home',
  path: '/'
},
{
  name: 'Services',
  path: '/services'
},
{
  name: 'CCTV Brands',
  path: '/brands'
},
{
  name: 'About',
  path: '/about'
},
{
  name: 'Contact',
  path: '/contact'
}];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-brand-black/90 backdrop-blur-md border-b border-gray-800 py-3' : 'bg-transparent py-5'}`}>

      <div className="container-inner px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-10 h-10 bg-brand-card border border-gray-800 rounded-lg overflow-hidden group-hover:border-brand-green transition-colors">
            <span className="text-2xl font-bold text-brand-green italic transform -skew-x-12">
              Z
            </span>
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-wider text-white leading-tight">
              ZETELC
            </span>
            <span className="text-xs font-medium text-brand-green tracking-[0.2em] leading-tight">
              SYSTEMS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-white' : 'text-brand-muted'}`}>

                {link.name}
                {isActive &&
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-green"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30
                  }} />

                }
              </Link>);

          })}
          <Link to="/contact" className="btn-primary py-2 px-4 text-sm">
            Get Quote
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu">

          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <>
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)} />

            <motion.div
            initial={{
              x: '100%'
            }}
            animate={{
              x: 0
            }}
            exit={{
              x: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 200
            }}
            className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-brand-card border-l border-gray-800 z-50 flex flex-col md:hidden">

              <div className="flex items-center justify-between p-5 border-b border-gray-800">
                <span className="text-lg font-bold text-white">Menu</span>
                <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-muted hover:text-white p-2"
                aria-label="Close menu">

                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col p-5 gap-4">
                {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-lg font-medium py-2 border-b border-gray-800/50 ${isActive ? 'text-brand-green' : 'text-brand-muted hover:text-white'}`}>

                      {link.name}
                    </Link>);

              })}
                <Link to="/contact" className="btn-primary mt-4 w-full">
                  Get a Free Quote
                </Link>
              </nav>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </header>);

}