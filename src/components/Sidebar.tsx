import { useState, useEffect } from 'react';
import { 
  User, Briefcase, FolderGit2, BookOpen, MessageSquare, 
  Plus, Trash2, Globe, Github, Linkedin, Twitter, Mail, Link, PlusCircle, Sparkles
} from 'lucide-react';
import { PortfolioConfig, SkillItem, EducationItem, ExperienceItem, ProjectItem, BlogItem } from '../types';
import { THEMES } from '../templates';

interface SidebarProps {
  config: PortfolioConfig;
  onChange: (updater: (prev: PortfolioConfig) => PortfolioConfig) => void;
}

export default function Sidebar({ config, onChange }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'projects' | 'blogs' | 'logs'>('hero');
  const [submissions, setSubmissions] = useState<any[]>([]);

  // Periodically read from local storage to show submissions made in the live preview iframe!
  useEffect(() => {
    const checkSubmissions = () => {
      try {
        const stored = localStorage.getItem('portfolio_submissions');
        if (stored) {
          setSubmissions(JSON.parse(stored));
        }
      } catch (e) {
        console.error(e);
      }
    };
    checkSubmissions();
    const interval = setInterval(checkSubmissions, 2000);
    return () => clearInterval(interval);
  }, []);

  const clearSubmissions = () => {
    localStorage.removeItem('portfolio_submissions');
    setSubmissions([]);
  };

  // State handles for adding temporary items
  const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend', level: 80 });
  const [newEdu, setNewEdu] = useState({ degree: '', school: '', year: '' });
  const [newExp, setNewExp] = useState({ role: '', company: '', duration: '', description: '' });
  
  const [newProj, setNewProj] = useState<Omit<ProjectItem, 'id'>>({
    title: '',
    description: '',
    tech: [],
    link: '#',
    github: '#',
    category: 'Web App',
    imageStyle: 'abstract'
  });
  const [projTechInput, setProjTechInput] = useState('');

  const [newBlog, setNewBlog] = useState<Omit<BlogItem, 'id'>>({
    title: '',
    excerpt: '',
    content: '',
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    readTime: '5 min read',
    category: 'General'
  });

  // Helper updaters
  const updateHero = (field: string, value: any) => {
    onChange((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [field]: value
      }
    }));
  };

  const updateAbout = (field: string, value: any) => {
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        [field]: value
      }
    }));
  };

  // Add/Remove Helpers
  const handleAddSkill = () => {
    if (!newSkill.name.trim()) return;
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        skills: [...prev.about.skills, { ...newSkill }]
      }
    }));
    setNewSkill({ name: '', category: 'Frontend', level: 80 });
  };

  const handleRemoveSkill = (index: number) => {
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        skills: prev.about.skills.filter((_, i) => i !== index)
      }
    }));
  };

  const handleAddEdu = () => {
    if (!newEdu.degree.trim() || !newEdu.school.trim()) return;
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        education: [...prev.about.education, { ...newEdu }]
      }
    }));
    setNewEdu({ degree: '', school: '', year: '' });
  };

  const handleRemoveEdu = (index: number) => {
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        education: prev.about.education.filter((_, i) => i !== index)
      }
    }));
  };

  const handleAddExp = () => {
    if (!newExp.role.trim() || !newExp.company.trim()) return;
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        experience: [...prev.about.experience, { ...newExp }]
      }
    }));
    setNewExp({ role: '', company: '', duration: '', description: '' });
  };

  const handleRemoveExp = (index: number) => {
    onChange((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        experience: prev.about.experience.filter((_, i) => i !== index)
      }
    }));
  };

  const handleAddProject = () => {
    if (!newProj.title.trim() || !newProj.description.trim()) return;
    const techArray = projTechInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);
    
    onChange((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          ...newProj,
          id: `proj-${Date.now()}`,
          tech: techArray.length > 0 ? techArray : ['HTML', 'CSS']
        }
      ]
    }));
    
    setNewProj({
      title: '',
      description: '',
      tech: [],
      link: '#',
      github: '#',
      category: 'Web App',
      imageStyle: 'abstract'
    });
    setProjTechInput('');
  };

  const handleRemoveProject = (id: string) => {
    onChange((prev) => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  };

  const handleAddBlog = () => {
    if (!newBlog.title.trim() || !newBlog.content.trim()) return;
    onChange((prev) => ({
      ...prev,
      blogs: [
        ...prev.blogs,
        {
          ...newBlog,
          id: `blog-${Date.now()}`
        }
      ]
    }));
    setNewBlog({
      title: '',
      excerpt: '',
      content: '',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '5 min read',
      category: 'General'
    });
  };

  const handleRemoveBlog = (id: string) => {
    onChange((prev) => ({
      ...prev,
      blogs: prev.blogs.filter(b => b.id !== id)
    }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      
      {/* Sidebar Tabs Headings */}
      <div className="flex border-b border-slate-800 overflow-x-auto bg-slate-950 scrollbar-none">
        <button
          onClick={() => setActiveTab('hero')}
          className={`flex items-center gap-2 px-4 py-4 text-xs font-semibold shrink-0 transition-colors border-b-2 focus:outline-none ${activeTab === 'hero' ? 'border-indigo-500 text-indigo-400 bg-slate-900/40' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Hero & Theme</span>
        </button>

        <button
          onClick={() => setActiveTab('about')}
          className={`flex items-center gap-2 px-4 py-4 text-xs font-semibold shrink-0 transition-colors border-b-2 focus:outline-none ${activeTab === 'about' ? 'border-indigo-500 text-indigo-400 bg-slate-900/40' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Bio & Skills</span>
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`flex items-center gap-2 px-4 py-4 text-xs font-semibold shrink-0 transition-colors border-b-2 focus:outline-none ${activeTab === 'projects' ? 'border-indigo-500 text-indigo-400 bg-slate-900/40' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Projects ({config.projects.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('blogs')}
          className={`flex items-center gap-2 px-4 py-4 text-xs font-semibold shrink-0 transition-colors border-b-2 focus:outline-none ${activeTab === 'blogs' ? 'border-indigo-500 text-indigo-400 bg-slate-900/40' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Blogs ({config.blogs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`flex items-center gap-2 px-4 py-4 text-xs font-semibold shrink-0 transition-colors border-b-2 focus:outline-none relative ${activeTab === 'logs' ? 'border-indigo-500 text-indigo-400 bg-slate-900/40' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Inbox</span>
          {submissions.length > 0 && (
            <span className="absolute top-2.5 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          )}
        </button>
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* TAB 1: HERO & STYLING */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Visual Theme Setup</span>
              </h3>
              <p className="text-xs text-slate-500 mb-3.5">Choose a design system color scheme and matching font pair.</p>
              
              <div className="grid grid-cols-1 gap-2.5">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => onChange(prev => ({ ...prev, themeId: theme.id }))}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${config.themeId === theme.id ? 'border-indigo-500 bg-indigo-950/20 text-slate-100 shadow-sm' : 'border-slate-800 hover:border-slate-700 bg-slate-900/50 text-slate-300'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-5 h-5 rounded-full border border-slate-700/50 shadow-inner shrink-0" 
                        style={{ backgroundColor: theme.primaryHex }}
                      />
                      <div>
                        <div className="text-xs font-semibold">{theme.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">Font: {theme.fontSans}</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-slate-800 bg-slate-950 text-slate-500">
                      {theme.isDark ? 'Dark Theme' : 'Light Theme'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-slate-800" />

            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-4">Personal Metadata</h3>
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={config.hero.name}
                    onChange={(e) => updateHero('name', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1.5">Professional Role</label>
                  <input
                    type="text"
                    value={config.hero.title}
                    onChange={(e) => updateHero('title', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="e.g. Senior Frontend Developer"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1.5">Current Location</label>
                  <input
                    type="text"
                    value={config.hero.location}
                    onChange={(e) => updateHero('location', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="e.g. New York, NY"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1.5">Short Hero Bio</label>
                  <textarea
                    value={config.hero.bio}
                    onChange={(e) => updateHero('bio', e.target.value)}
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    placeholder="Short summary displayed under title..."
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-800" />

            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-4">Avatar Graphics</h3>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                {(['gradient', 'initials', 'tech', 'minimalist', 'creative'] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => updateHero('avatarStyle', style)}
                    className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all capitalize ${config.hero.avatarStyle === style ? 'border-indigo-500 bg-indigo-950/20 text-indigo-400' : 'border-slate-800 hover:border-slate-700 text-slate-400'}`}
                  >
                    {style}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1.5">Avatar Color Accent</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={config.hero.avatarColor}
                    onChange={(e) => updateHero('avatarColor', e.target.value)}
                    className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={config.hero.avatarColor}
                    onChange={(e) => updateHero('avatarColor', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-800" />

            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-slate-400" />
                <span>Social Connections</span>
              </h3>
              
              <div className="space-y-3">
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-500"><Github className="w-3.5 h-3.5" /></span>
                  <input
                    type="text"
                    value={config.hero.github}
                    onChange={(e) => updateHero('github', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="https://github.com/yourusername"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-500"><Linkedin className="w-3.5 h-3.5" /></span>
                  <input
                    type="text"
                    value={config.hero.linkedin}
                    onChange={(e) => updateHero('linkedin', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="https://linkedin.com/in/yourusername"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-500"><Twitter className="w-3.5 h-3.5" /></span>
                  <input
                    type="text"
                    value={config.hero.twitter}
                    onChange={(e) => updateHero('twitter', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="https://twitter.com/yourusername"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-500"><Mail className="w-3.5 h-3.5" /></span>
                  <input
                    type="email"
                    value={config.hero.email}
                    onChange={(e) => updateHero('email', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-500"><Link className="w-3.5 h-3.5" /></span>
                  <input
                    type="text"
                    value={config.hero.resumeUrl}
                    onChange={(e) => updateHero('resumeUrl', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Resume Link / File Path"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BIO & SKILLS */}
        {activeTab === 'about' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">Extended Biography</h3>
              <p className="text-xs text-slate-500 mb-3">A thorough narrative outlining your career path and values.</p>
              <textarea
                value={config.about.extendedBio}
                onChange={(e) => updateAbout('extendedBio', e.target.value)}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                placeholder="Write your story..."
              />
            </div>

            <hr className="border-slate-800" />

            {/* Skills Segment */}
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Skills & Technical Strengths</h3>
              
              {/* Existing Skills list */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {config.about.skills.map((skill, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 px-2 py-1 bg-slate-850 border border-slate-800 rounded-lg text-[10px] font-sans">
                    <span className="text-indigo-400 font-mono text-[9px] uppercase">{skill.category}:</span>
                    <span className="text-slate-200">{skill.name} ({skill.level}%)</span>
                    <button 
                      onClick={() => handleRemoveSkill(idx)}
                      className="text-slate-500 hover:text-red-400 p-0.5 focus:outline-none"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  </span>
                ))}
                {config.about.skills.length === 0 && (
                  <p className="text-xs text-slate-500 font-sans italic py-1">No skills added yet.</p>
                )}
              </div>

              {/* Add Skill form */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-3">
                <p className="text-[10px] font-mono text-slate-400">Add Technical Skill</p>
                
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                    placeholder="e.g. JavaScript"
                  />
                  
                  <select
                    value={newSkill.category}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, category: e.target.value }))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-400 focus:outline-none cursor-pointer"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Databases">Databases</option>
                    <option value="DevOps">DevOps</option>
                    <option value="Design">Design</option>
                    <option value="Tools">Tools</option>
                    <option value="Analytics">Analytics</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1">
                      <span>Proficiency Level</span>
                      <span>{newSkill.level}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={newSkill.level}
                      onChange={(e) => setNewSkill(prev => ({ ...prev, level: parseInt(e.target.value) }))}
                      className="w-full accent-indigo-500 cursor-ew-resize h-1 bg-slate-800 rounded-lg appearance-none"
                    />
                  </div>
                  <button
                    onClick={handleAddSkill}
                    className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shrink-0 focus:outline-none"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <hr className="border-slate-800" />

            {/* Employment Timeline Section */}
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Employment Timeline</h3>
              
              <div className="space-y-3 mb-4">
                {config.about.experience.map((exp, idx) => (
                  <div key={idx} className="flex justify-between items-start bg-slate-900/50 border border-slate-800 p-3 rounded-xl text-xs">
                    <div>
                      <h4 className="font-semibold text-slate-200">{exp.role}</h4>
                      <p className="text-slate-400 text-[11px]">{exp.company} • <span className="font-mono text-[10px] text-slate-500">{exp.duration}</span></p>
                    </div>
                    <button 
                      onClick={() => handleRemoveExp(idx)}
                      className="text-slate-500 hover:text-red-400 p-1 focus:outline-none"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Experience form */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-3">
                <p className="text-[10px] font-mono text-slate-400">Add Professional Role</p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newExp.role}
                    onChange={(e) => setNewExp(prev => ({ ...prev, role: e.target.value }))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                    placeholder="Role title"
                  />
                  <input
                    type="text"
                    value={newExp.company}
                    onChange={(e) => setNewExp(prev => ({ ...prev, company: e.target.value }))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                    placeholder="Company name"
                  />
                </div>
                <input
                  type="text"
                  value={newExp.duration}
                  onChange={(e) => setNewExp(prev => ({ ...prev, duration: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                  placeholder="Duration (e.g. 2022 - Present)"
                />
                <textarea
                  value={newExp.description}
                  onChange={(e) => setNewExp(prev => ({ ...prev, description: e.target.value }))}
                  rows={2}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none resize-none"
                  placeholder="Key accomplishments..."
                />
                <button
                  onClick={handleAddExp}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 font-semibold rounded-lg flex items-center justify-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Append Role</span>
                </button>
              </div>
            </div>

            <hr className="border-slate-800" />

            {/* Education Section */}
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Academic Degrees</h3>
              
              <div className="space-y-3 mb-4">
                {config.about.education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start bg-slate-900/50 border border-slate-800 p-3 rounded-xl text-xs">
                    <div>
                      <h4 className="font-semibold text-slate-200">{edu.degree}</h4>
                      <p className="text-slate-400 text-[11px]">{edu.school} • <span className="font-mono text-[10px] text-slate-500">{edu.year}</span></p>
                    </div>
                    <button 
                      onClick={() => handleRemoveEdu(idx)}
                      className="text-slate-500 hover:text-red-400 p-1 focus:outline-none"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Education form */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-3">
                <p className="text-[10px] font-mono text-slate-400">Add Academic Credential</p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newEdu.degree}
                    onChange={(e) => setNewEdu(prev => ({ ...prev, degree: e.target.value }))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                    placeholder="Degree (e.g. B.S. CS)"
                  />
                  <input
                    type="text"
                    value={newEdu.school}
                    onChange={(e) => setNewEdu(prev => ({ ...prev, school: e.target.value }))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                    placeholder="School / University"
                  />
                </div>
                <input
                  type="text"
                  value={newEdu.year}
                  onChange={(e) => setNewEdu(prev => ({ ...prev, year: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                  placeholder="Years (e.g. 2018 - 2022)"
                />
                <button
                  onClick={handleAddEdu}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 font-semibold rounded-lg flex items-center justify-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Append Degree</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">Projects Showcase</h3>
              <p className="text-xs text-slate-500 mb-4">Add, view, or remove items displayed in your portfolio grid.</p>

              <div className="space-y-3.5">
                {config.projects.map((proj) => (
                  <div key={proj.id} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 relative group">
                    <button
                      onClick={() => handleRemoveProject(proj.id)}
                      className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-900 rounded-lg transition-colors focus:outline-none"
                      title="Delete project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[9px] font-mono tracking-wider uppercase bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-md">{proj.category}</span>
                      <span className="text-[9px] font-mono text-slate-500">Thumbnail: {proj.imageStyle}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-200">{proj.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{proj.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-3">
                      {proj.tech.map((t, i) => (
                        <span key={i} className="text-[9px] font-mono text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
                {config.projects.length === 0 && (
                  <p className="text-xs text-slate-500 font-sans italic text-center py-6">No projects listed yet. Append some below!</p>
                )}
              </div>
            </div>

            <hr className="border-slate-800" />

            {/* Add Project Form */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
              <h4 className="text-xs font-mono text-indigo-400 flex items-center gap-1">
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Create Portfolio Entry</span>
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">Project Title</label>
                  <input
                    type="text"
                    value={newProj.title}
                    onChange={(e) => setNewProj(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                    placeholder="e.g. Cyber Security Dashboard"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1">Filter Category</label>
                    <input
                      type="text"
                      value={newProj.category}
                      onChange={(e) => setNewProj(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                      placeholder="e.g. Web App, Tool"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1">SVG Backdrop</label>
                    <select
                      value={newProj.imageStyle}
                      onChange={(e) => setNewProj(prev => ({ ...prev, imageStyle: e.target.value as any }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-2 text-slate-400 focus:outline-none cursor-pointer"
                    >
                      <option value="abstract">Abstract Shapes</option>
                      <option value="code">Code Lines</option>
                      <option value="circuit">Electronics Circuit</option>
                      <option value="chart">Analytics Wave</option>
                      <option value="gradient">Clean Gradient</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">Tech Stack (comma-separated)</label>
                  <input
                    type="text"
                    value={projTechInput}
                    onChange={(e) => setProjTechInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                    placeholder="e.g. React, Python, Docker"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1">Live URL Link</label>
                    <input
                      type="text"
                      value={newProj.link}
                      onChange={(e) => setNewProj(prev => ({ ...prev, link: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none font-mono text-[10px]"
                      placeholder="#"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1">GitHub Repo URL</label>
                    <input
                      type="text"
                      value={newProj.github}
                      onChange={(e) => setNewProj(prev => ({ ...prev, github: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none font-mono text-[10px]"
                      placeholder="https://github.com/..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">Brief Description</label>
                  <textarea
                    value={newProj.description}
                    onChange={(e) => setNewProj(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-slate-200 focus:outline-none resize-none"
                    placeholder="Describe project details..."
                  />
                </div>

                <button
                  onClick={handleAddProject}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg shadow-sm transition-all text-xs"
                >
                  Append Project Entry
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: BLOGS */}
        {activeTab === 'blogs' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">Personal Journal Entries</h3>
              <p className="text-xs text-slate-500 mb-4">Add or manage articles displayed under the Journal section.</p>

              <div className="space-y-3.5">
                {config.blogs.map((blog) => (
                  <div key={blog.id} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 relative group">
                    <button
                      onClick={() => handleRemoveBlog(blog.id)}
                      className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-900 rounded-lg transition-colors focus:outline-none"
                      title="Delete blog post"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 mb-1.5">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h4 class="text-xs font-bold text-slate-200">{blog.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{blog.excerpt}</p>
                  </div>
                ))}
                {config.blogs.length === 0 && (
                  <p className="text-xs text-slate-500 font-sans italic text-center py-6">No journal posts listed. Append some below!</p>
                )}
              </div>
            </div>

            <hr className="border-slate-800" />

            {/* Add Blog Form */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
              <h4 className="text-xs font-mono text-indigo-400 flex items-center gap-1">
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Create Journal Entry</span>
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">Article Title</label>
                  <input
                    type="text"
                    value={newBlog.title}
                    onChange={(e) => setNewBlog(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                    placeholder="e.g. Master CSS Grid Systems"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1">Read Time</label>
                    <input
                      type="text"
                      value={newBlog.readTime}
                      onChange={(e) => setNewBlog(prev => ({ ...prev, readTime: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                      placeholder="e.g. 5 min read"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1">Category Label</label>
                    <input
                      type="text"
                      value={newBlog.category}
                      onChange={(e) => setNewBlog(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                      placeholder="e.g. Technical, Life"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">Short Preview Excerpt</label>
                  <input
                    type="text"
                    value={newBlog.excerpt}
                    onChange={(e) => setNewBlog(prev => ({ ...prev, excerpt: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none"
                    placeholder="A catchy 1-2 sentence preview summary..."
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">Article Body Content</label>
                  <textarea
                    value={newBlog.content}
                    onChange={(e) => setNewBlog(prev => ({ ...prev, content: e.target.value }))}
                    rows={4}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-slate-200 focus:outline-none resize-none"
                    placeholder="Type article content here. Use double newlines for paragraph spacing..."
                  />
                </div>

                <button
                  onClick={handleAddBlog}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg shadow-sm transition-all text-xs"
                >
                  Append Journal Entry
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: INBOUND SUBMISSIONS LOG */}
        {activeTab === 'logs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Interactive Preview Inbox</h3>
                <p className="text-xs text-slate-500">Form submissions placed inside the right-hand browser preview appear here instantly!</p>
              </div>
              {submissions.length > 0 && (
                <button
                  onClick={clearSubmissions}
                  className="text-xs font-mono text-red-400 hover:underline hover:text-red-300 focus:outline-none flex items-center gap-1 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Log</span>
                </button>
              )}
            </div>

            <div className="space-y-3 pt-2">
              {submissions.map((sub, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">{sub.name}</span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {new Date(sub.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-indigo-400 select-all">{sub.email}</div>
                  <hr className="border-slate-800/60 my-1" />
                  <p className="text-xs text-slate-300 italic leading-relaxed">&quot;{sub.message}&quot;</p>
                </div>
              ))}

              {submissions.length === 0 && (
                <div className="text-center py-12 px-4 bg-slate-950/40 border border-dashed border-slate-800 rounded-2xl">
                  <MessageSquare className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                  <p className="text-xs text-slate-400 font-semibold mb-1">Inbox is Empty</p>
                  <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                    Try filling out the contact form inside the <strong>Right Live Preview</strong> frame—the submissions will log here instantly in real-time!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
