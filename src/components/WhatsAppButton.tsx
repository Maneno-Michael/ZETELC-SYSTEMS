import React, { useState, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
const WhatsAppIcon = ({ className = 'w-6 h-6' }: {className?: string;}) =>
<svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>;

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '254717170230';
  const defaultMessage =
  'Hello! I would like to enquire about your security services.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.9
          }}
          transition={{
            duration: 0.25,
            ease: 'easeOut'
          }}
          className="absolute bottom-16 right-0 w-[340px] rounded-2xl shadow-2xl overflow-hidden"
          style={{
            boxShadow: '0 8px 40px rgba(0,0,0,0.35)'
          }}>

            {/* Header */}
            <div className="bg-[#075E54] px-5 py-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-[15px] leading-tight">
                  ZETELC SYSTEMS
                </p>
                <p className="text-green-200 text-xs mt-0.5">
                  Typically replies instantly
                </p>
              </div>
              <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors p-1"
              aria-label="Close chat widget">

                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div
            className="bg-[#E5DDD5] px-4 py-5"
            style={{
              backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='a' patternUnits='userSpaceOnUse' width='40' height='40'%3E%3Cpath d='M0 20h40M20 0v40' fill='none' stroke='%23ccc' stroke-width='.3' opacity='.3'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='200' height='200' fill='%23E5DDD5'/%3E%3Crect width='200' height='200' fill='url(%23a)'/%3E%3C/svg%3E\")"
            }}>

              <motion.div
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.15,
                duration: 0.3
              }}>

                <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-[85%] relative">
                  <div className="absolute -top-0 -left-2 w-0 h-0 border-t-[8px] border-t-white border-l-[8px] border-l-transparent"></div>
                  <p className="text-gray-800 text-[14px] leading-relaxed">
                    👋 Hello! How can we help you today? Send us a message and
                    we'll get back to you right away.
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1.5 text-right">
                    ZETELC Systems
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Message Preview */}
            <div className="bg-[#F0F0F0] px-4 py-3 border-t border-gray-200">
              <div className="bg-white rounded-lg px-3 py-2.5 text-[13px] text-gray-500 border border-gray-200">
                {defaultMessage}
              </div>
            </div>

            {/* CTA Button */}
            <div className="bg-[#F0F0F0] px-4 pb-4 pt-1">
              <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold py-3 rounded-full transition-colors text-[15px]">

                <WhatsAppIcon className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-[#25D366] hover:bg-[#20BD5A] text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-110 flex items-center justify-center"
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}>

        {!isOpen &&
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-30"></div>
        }
        <motion.div
          animate={{
            rotate: isOpen ? 90 : 0
          }}
          transition={{
            duration: 0.2
          }}>

          {isOpen ?
          <X className="w-6 h-6 relative z-10" /> :

          <WhatsAppIcon className="w-6 h-6 relative z-10" />
          }
        </motion.div>
      </button>
    </div>);

}