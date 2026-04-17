import { motion, AnimatePresence } from 'framer-motion';
import { X, Linkedin, Mail, MessageCircle } from 'lucide-react';

const LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ziqimiao/',
    icon: Linkedin,
    color: '#0077b5',
    bg: '#e8f4fb',
    sub: 'linkedin.com/in/ziqimiao',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/8618649556983',
    icon: MessageCircle,
    color: '#25d366',
    bg: '#e6f9ee',
    sub: '+86 186 4955 6983',
  },
  {
    label: 'Email',
    href: 'mailto:miaoziqi1205@gmail.com',
    icon: Mail,
    color: '#075e54',
    bg: '#e6f4f1',
    sub: 'miaoziqi1205@gmail.com',
  },
];

export default function ContactModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed z-50 left-0 right-0 bottom-0 sm:left-1/2 sm:right-auto sm:bottom-auto sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[360px] bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-6 pb-8 sm:pb-6"
          >
            {/* drag handle on mobile */}
            <div className="sm:hidden w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />

            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-semibold font-inter text-gray-900">Get in touch</h2>
                <p className="text-sm text-gray-400 font-inter mt-0.5">Reach out to Ashley directly</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="space-y-3">
              {LINKS.map(({ label, href, icon: Icon, color, bg, sub }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all hover:shadow-md active:scale-[0.98]"
                  style={{ backgroundColor: bg }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: color + '20' }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold font-inter" style={{ color }}>{label}</p>
                    <p className="text-xs text-gray-400 font-inter truncate">{sub}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}