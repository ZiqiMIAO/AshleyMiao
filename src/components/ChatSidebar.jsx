import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ASHLEY_AVATAR } from '../lib/useAvatar';
import ContactModal from './ContactModal';
import { ASHLEY_RESUME } from '../lib/ashleyData';
import { Briefcase, GraduationCap, Wrench, FolderOpen } from 'lucide-react';

export default function ChatSidebar() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Sidebar Header */}
      <div className="px-4 py-3 flex items-center justify-between" style={{ backgroundColor: '#075e54' }}>
        <h1 className="text-sm font-semibold text-white font-inter">Ashley Ziqi MIAO</h1>
        <div className="flex items-center gap-2">
          <Link to="/projects" className="px-2.5 py-1 rounded-full text-xs font-medium text-white/80 hover:bg-white/20 transition-colors font-inter">
            Projects
          </Link>
          <button onClick={() => setContactOpen(true)} className="px-2.5 py-1 rounded-full text-xs font-medium text-white/80 hover:bg-white/20 transition-colors font-inter">
            Contact
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="p-5 border-b border-gray-100 bg-gray-50">
        <div className="flex flex-col items-center text-center gap-3">
          <img src={ASHLEY_AVATAR} alt="Ashley" className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md" />
          <div>
            <h2 className="text-base font-bold text-gray-900 font-inter">Ashley MIAO</h2>
            <div className="flex items-center justify-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-green-600 font-inter">Online · AI-powered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Experience */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Briefcase className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide font-inter">Experience</span>
          </div>
          <div className="space-y-2">
            {ASHLEY_RESUME.experience.slice(0, 2).map((exp, i) =>
            <div key={i} className="bg-gray-50 rounded-xl px-3 py-2.5">
                <p className="text-xs font-semibold text-gray-800 font-inter">{exp.role}</p>
                <p className="text-[11px] text-gray-500 font-inter">{exp.company} · {exp.years}</p>
              </div>
            )}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide font-inter">Education</span>
          </div>
          <div className="space-y-2">
            {ASHLEY_RESUME.education.map((edu, i) =>
            <div key={i} className="bg-gray-50 rounded-xl px-3 py-2.5">
                <p className="text-xs font-semibold text-gray-800 font-inter">{edu.school}</p>
                <p className="text-[11px] text-gray-500 font-inter">{edu.degree.split(',')[0]} · {edu.years}</p>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Wrench className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide font-inter">Skills</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ASHLEY_RESUME.skills.slice(0, 8).map((skill) =>
            <span key={skill} className="text-[10px] font-medium px-2 py-1 rounded-full bg-green-50 text-green-700 font-inter">{skill}</span>
            )}
          </div>
        </div>

        {/* Projects Link */}
        <Link to="/projects" className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
          <FolderOpen className="w-4 h-4 text-green-700" />
          <span className="text-xs font-semibold text-green-700 font-inter">View All Projects →</span>
        </Link>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>);

}