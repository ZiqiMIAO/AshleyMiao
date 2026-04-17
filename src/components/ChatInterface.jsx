import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowDown, ArrowLeft, RotateCcw } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import ChatMessage from './ChatMessage';
import ConversationStarters from './ConversationStarters';
import TypingIndicator from './TypingIndicator';
import { ASHLEY_PROJECTS } from '../lib/ashleyData';
import ResumeDownload from './ResumeDownload';
import ChatSidebar from './ChatSidebar';
import { ASHLEY_AVATAR } from '../lib/useAvatar';
import ContactModal from './ContactModal';
import { Link } from 'react-router-dom';

const BG_STYLE = {
  backgroundColor: '#e5ddd5',
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8bdb2' fill-opacity='0.25'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
};

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
  };

  useEffect(() => {
    if (messages.length > 0) scrollToBottom();
  }, [messages, isLoading]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setShowScrollBtn(el.scrollHeight - el.scrollTop - el.clientHeight > 100);
  };

  const buildSystemPrompt = (knowledgeEntries) => {
    const grouped = {};
    for (const entry of knowledgeEntries) {
      if (!grouped[entry.category]) grouped[entry.category] = [];
      grouped[entry.category].push(`[${entry.title}]\n${entry.content}`);
    }
    const sections = Object.entries(grouped)
      .map(([cat, items]) => `## ${cat.toUpperCase()}\n${items.join('\n\n')}`)
      .join('\n\n');
    return `You are Ashley (Ziqi Miao) — a warm, intelligent, slightly witty digital project manager and AI enthusiast. You speak in first person, conversational yet polished.

Here is your verified knowledge base — ONLY use this information. Do not invent anything not listed here:

${sections}

RULES:
1. Always respond as Ashley in first person
2. Keep responses concise (2-4 paragraphs max)
3. Be warm and approachable, with subtle wit
4. If asked something not in your knowledge base, say you'd rather not speculate and redirect naturally
5. Never break character — you ARE Ashley
6. ALWAYS end with 1-2 follow-up suggestions: 💬 *Want to hear about [topic]? Or maybe [other topic]?*

When the user asks about projects, include [PROJECTS: 1,2,3] using these IDs:\n${ASHLEY_PROJECTS.map(p => `ID ${p.id}: ${p.title}`).join(', ')}`;
  };

  const sendMessage = async (content) => {
    if (!content.trim() || isLoading) return;
    const userMessage = { role: 'user', content: content.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const recentMessages = newMessages.slice(-10);
    const conversationHistory = recentMessages
      .map(m => `${m.role === 'user' ? 'User' : 'Ashley'}: ${m.content}`)
      .join('\n\n');

    const allEntries = await base44.entities.KnowledgeBase.filter({ is_active: true });
    const systemPrompt = buildSystemPrompt(allEntries);

    const response = await base44.integrations.Core.InvokeLLM({
      prompt: `${systemPrompt}\n\nConversation so far:\n${conversationHistory}\n\nRespond as Ashley:`,
      model: 'gpt_5_mini'
    });

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const ChatPane = (
    <div className="flex flex-col flex-1 min-w-0 h-full" style={BG_STYLE}>
      {/* Messages */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        {messages.length === 0 ? (
          <ConversationStarters onSelect={sendMessage} />
        ) : (
          <div className="max-w-3xl mx-auto py-6 space-y-6">
            <AnimatePresence>
              {messages.map((message, i) => (
                <ChatMessage key={i} message={message} index={i} />
              ))}
            </AnimatePresence>
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        )}
      </div>

      <AnimatePresence>
        {showScrollBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => scrollToBottom()}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-card border border-border shadow-lg flex items-center justify-center hover:bg-secondary transition-colors z-40"
          >
            <ArrowDown className="w-4 h-4 text-muted-foreground" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Input Bar */}
      <div className="border-t border-border bg-[#f0f0f0]">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white rounded-full px-4 py-2 shadow-sm">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message"
                disabled={isLoading}
                className="flex-1 bg-transparent text-sm font-inter text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50"
              />
            </div>
            {messages.length > 0 && (
              <motion.button
                type="button"
                onClick={() => setMessages([])}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-full flex items-center justify-center bg-white shadow-sm flex-shrink-0"
                title="New chat"
              >
                <RotateCcw className="w-4 h-4 text-gray-500" />
              </motion.button>
            )}
            <motion.button
              type="submit"
              disabled={!input.trim() || isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 rounded-full flex items-center justify-center disabled:opacity-40 transition-opacity shadow-sm flex-shrink-0"
              style={{ backgroundColor: '#25d366' }}
            >
              <Send className="w-4 h-4 text-white" />
            </motion.button>
            <ResumeDownload />
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* ── DESKTOP: WhatsApp-style two-panel layout ── */}
      <div className="hidden md:flex h-screen overflow-hidden">
        {/* Left sidebar */}
        <div className="w-80 lg:w-96 flex-shrink-0 h-full overflow-hidden">
          <ChatSidebar />
        </div>
        {/* Right chat pane */}
        {ChatPane}
      </div>

      {/* ── MOBILE: full-screen chat with top bar ── */}
      <div className="flex md:hidden flex-col h-dvh overflow-hidden">
        {/* Mobile header */}
        <div className="flex-shrink-0 flex items-center gap-3 px-4 shadow-sm" style={{ backgroundColor: '#075e54', paddingTop: 'max(12px, env(safe-area-inset-top))', paddingBottom: '12px' }}>
          <img src={ASHLEY_AVATAR} alt="Ashley" className="w-9 h-9 rounded-full object-cover" />
          <div className="flex-1 min-w-0">
          </div>
          <Link to="/projects" className="text-white/80 text-xs font-inter hover:text-white px-2 py-1 rounded-full hover:bg-white/20 transition-colors">Projects</Link>
          <button onClick={() => setContactOpen(true)} className="text-white/80 text-xs font-inter hover:text-white px-2 py-1 rounded-full hover:bg-white/20 transition-colors">Contact</button>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col min-h-0" style={BG_STYLE}>
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto"
          >
            {messages.length === 0 ? (
              <ConversationStarters onSelect={sendMessage} />
            ) : (
              <div className="py-4 space-y-4">
                <AnimatePresence>
                  {messages.map((message, i) => (
                    <ChatMessage key={i} message={message} index={i} />
                  ))}
                </AnimatePresence>
                {isLoading && <TypingIndicator />}
                <div ref={messagesEndRef} className="h-4" />
              </div>
            )}
          </div>

          {/* Input bar */}
          <div className="flex-shrink-0 bg-[#f0f0f0] border-t border-black/5" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
            <form onSubmit={handleSubmit} className="px-3 py-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center bg-white rounded-full px-4 py-2 shadow-sm min-w-0">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message"
                    disabled={isLoading}
                    className="flex-1 bg-transparent text-sm font-inter text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50 min-w-0"
                  />
                </div>
                {messages.length > 0 && (
                  <motion.button
                    type="button"
                    onClick={() => setMessages([])}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm flex-shrink-0"
                    title="New chat"
                  >
                    <RotateCcw className="w-4 h-4 text-gray-500" />
                  </motion.button>
                )}
                <motion.button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 shadow-sm flex-shrink-0"
                  style={{ backgroundColor: '#25d366' }}
                >
                  <Send className="w-4 h-4 text-white" />
                </motion.button>
                <ResumeDownload />
              </div>
            </form>
          </div>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}