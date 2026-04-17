import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const CV_URL = "https://media.base44.com/files/public/69c280196ddddc140c3a87f2/d9025d4d4_CV2026.pdf";

export default function ResumeDownload() {
  return (
    <motion.a
      href={CV_URL}
      download="Ashley_Ziqi_Miao_CV.pdf"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-inter text-white shadow-sm transition-all"
      style={{ background: 'linear-gradient(135deg, #075e54, #128c7e)' }}
    >
      <Download className="w-3.5 h-3.5" />
      CV
    </motion.a>
  );
}