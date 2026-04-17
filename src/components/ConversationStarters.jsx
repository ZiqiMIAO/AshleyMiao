import { motion } from 'framer-motion';
import { CONVERSATION_STARTERS } from '../lib/ashleyData';
import { ASHLEY_AVATAR } from '../lib/useAvatar';

export default function ConversationStarters({ onSelect }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 pt-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center mb-10"
      >
        <div className="relative mb-6">
          <img src={ASHLEY_AVATAR} alt="Ashley" className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold font-inter tracking-tight text-foreground">
          Hey, I'm Ashley
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-sm leading-relaxed font-inter">
          AI Project Manager, digital strategist & creative technologist. Ask me anything — I'd love to chat.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
        {CONVERSATION_STARTERS.map((starter, i) => (
          <motion.button
            key={starter.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(starter.label)}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-card hover:border-ring/40 hover:shadow-md transition-all duration-200 text-left group"
          >
            <span className="text-lg opacity-60 group-hover:opacity-100 transition-opacity">
              {starter.icon}
            </span>
            <span className="text-sm font-medium font-inter text-foreground">
              {starter.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}