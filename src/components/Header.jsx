import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AvatarUpload from './AvatarUpload';
import ContactModal from './ContactModal';

export default function Header() {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-border/50"
      style={{ backgroundColor: '#075e54' }}
    >
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AvatarUpload size="sm" />
          <div>
            <h1 className="text-sm font-semibold font-inter tracking-tight text-white">
              Hey Ashley
            </h1>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[11px] text-green-200">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-green-100/70 text-xs font-inter opacity-60">AI-powered portfolio</span>
          <Link
            to="/projects"
            className="px-3 py-1.5 rounded-full text-xs font-semibold font-inter bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            Projects
          </Link>
          <button
            onClick={() => setContactOpen(true)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold font-inter bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </motion.header>
  );
}