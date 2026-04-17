import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-3">
      <div className="w-7 h-7 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center">
        <span className="text-xs">✦</span>
      </div>
      <div className="px-4 py-3 shadow-sm" style={{ backgroundColor: '#ffffff', borderRadius: '12px 12px 12px 2px' }}>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-gray-400"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1, 0.85] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}