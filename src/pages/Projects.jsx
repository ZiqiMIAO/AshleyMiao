import { motion } from 'framer-motion';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import ResumeDownload from '../components/ResumeDownload';
import { Link } from 'react-router-dom';
import { ASHLEY_PROJECTS } from '../lib/ashleyData';

export default function Projects() {
  return (
    <div className="min-h-screen font-inter" style={{ backgroundColor: '#e5ddd5', backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8bdb2' fill-opacity='0.25'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-white/20 backdrop-blur-xl" style={{ backgroundColor: '#075e54' }}>
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link to="/" className="bg-white/20 px-3 py-1.5 rounded-[32px] flex items-center gap-2 hover:bg-white/30 transition-colors">
            <ArrowLeft className="w-4 h-4 text-white" />
            <span className="text-sm text-white font-medium">Back</span>
          </Link>
          <h1 className="text-sm font-semibold text-white flex-1">Ashley's Projects</h1>
          <ResumeDownload />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-gray-600 bg-white/70 rounded-xl px-4 py-3 shadow-sm">
          
          A selection of work spanning AI, design, and strategy. Each project reflects my passion for where technology meets human experience.
        </motion.p>

        {ASHLEY_PROJECTS.map((project, i) =>
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover" />
            
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <span className="absolute bottom-3 left-3 text-xs font-semibold text-white/90 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
                {project.category}
              </span>
            </div>

            {/* Body */}
            <div className="px-5 py-4">
              <h2 className="text-base font-bold text-gray-900 mb-1.5">{project.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) =>
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{ backgroundColor: '#e6f4f1', color: '#075e54' }}>
                
                    {tag}
                  </span>
              )}
              </div>

              {/* View Live */}
              <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#075e54' }}>
              
                View Live
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </div>);

}