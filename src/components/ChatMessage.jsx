import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import ProjectCard from './ProjectCard';
import { ASHLEY_PROJECTS } from '../lib/ashleyData';
import { ASHLEY_AVATAR } from '../lib/useAvatar';

function parseProjectIds(content) {
  const match = content.match(/\[PROJECTS:\s*([\d,\s]+)\]/);
  if (!match) return { cleanContent: content, projectIds: [] };
  const ids = match[1].split(',').map(id => parseInt(id.trim())).filter(Boolean);
  const cleanContent = content.replace(/\[PROJECTS:\s*[\d,\s]+\]/, '').trim();
  return { cleanContent, projectIds: ids };
}

export default function ChatMessage({ message, index }) {
  const isUser = message.role === 'user';
  const { cleanContent, projectIds } = isUser
    ? { cleanContent: message.content, projectIds: [] }
    : parseProjectIds(message.content);

  const projects = projectIds
    .map(id => ASHLEY_PROJECTS.find(p => p.id === id))
    .filter(Boolean);

  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.05 }}
      className={`flex items-end gap-2 px-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {!isUser && (
        <img
          src={ASHLEY_AVATAR}
          alt="Ashley"
          className="w-7 h-7 rounded-full object-cover flex-shrink-0 ring-1 ring-white shadow-sm"
        />
      )}

      <div className={`max-w-[78%] space-y-2 flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className="relative px-3 py-2 rounded-xl shadow-sm"
          style={{
            backgroundColor: isUser ? '#dcf8c6' : '#ffffff',
            borderRadius: isUser
              ? '12px 12px 2px 12px'
              : '12px 12px 12px 2px',
          }}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed font-inter text-gray-800">{cleanContent}</p>
          ) : (
            <ReactMarkdown
              className="text-sm prose prose-sm max-w-none font-inter [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
              components={{
                p: ({ children }) => <p className="my-1.5 leading-relaxed text-gray-800">{children}</p>,
                strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                ul: ({ children }) => <ul className="my-1.5 ml-4 list-disc text-gray-800">{children}</ul>,
                ol: ({ children }) => <ol className="my-1.5 ml-4 list-decimal text-gray-800">{children}</ol>,
                li: ({ children }) => <li className="my-0.5 text-gray-800">{children}</li>,
                a: ({ children, ...props }) => (
                  <a {...props} className="text-green-700 underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                ),
              }}
            >
              {cleanContent}
            </ReactMarkdown>
          )}
          <p className={`text-[10px] mt-1 text-right ${isUser ? 'text-green-700/60' : 'text-gray-400'}`}>{time}</p>
        </div>

        {projects.length > 0 && (
          <div className="grid grid-cols-1 gap-3 w-full">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}