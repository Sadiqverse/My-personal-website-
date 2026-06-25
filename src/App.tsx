import { useState, useMemo } from 'react';
import { 
  Download, Code2, Eye, Laptop, Terminal, Palette, LineChart, 
  Sparkles, Layers, ArrowUpRight, HelpCircle
} from 'lucide-react';
import { PortfolioConfig } from './types';
import { TEMPLATES } from './templates';
import { generatePortfolioHtml } from './generator';
import Sidebar from './components/Sidebar';
import Preview from './components/Preview';
import CodeViewer from './components/CodeViewer';

export default function App() {
  // Active configuration state (defaults to Software Engineer preset)
  const [config, setConfig] = useState<PortfolioConfig>(TEMPLATES.engineer.config);
  
  // Tab control for the right-hand workspace section: 'preview' (Live Frame) or 'code' (HTML Code)
  const [rightTab, setRightTab] = useState<'preview' | 'code'>('preview');

  // Trigger dynamic static compiler to regenerate HTML on any parameter changes
  const generatedHtml = useMemo(() => {
    return generatePortfolioHtml(config);
  }, [config]);

  // Handle single-click template overrides
  const handleSelectTemplate = (templateKey: keyof typeof TEMPLATES) => {
    if (confirm(`Would you like to replace your current edits with the ${TEMPLATES[templateKey].name} template preset?`)) {
      setConfig(TEMPLATES[templateKey].config);
    }
  };

  // Compile and download the portfolio.html static file
  const handleDownload = () => {
    try {
      const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // Recommend file named index.html so they can publish or open instantly
      link.download = 'index.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to compile and download file', err);
      alert('Failed to generate file download. Please copy code from the code viewer instead.');
    }
  };

  return (
    <div id="workspace-root" className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* Top Main Navigation Control Bar */}
      <header className="border-b border-slate-900 bg-slate-950/85 backdrop-blur px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 z-20">
        
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 select-none">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-slate-100 tracking-tight">Static Portfolio Builder</h1>
              <span className="text-[10px] font-mono font-semibold bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/10">v1.2</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Design and export responsive personal web portfolios instantly</p>
          </div>
        </div>

        {/* Templates quick loader */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mr-1.5 select-none hidden lg:inline">Template Presets:</span>
          
          <button
            onClick={() => handleSelectTemplate('engineer')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-all focus:outline-none ${config.hero.name === 'Alex Rivera' ? 'bg-indigo-950/20 border-indigo-500/45 text-indigo-400' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-300'}`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Engineer</span>
          </button>

          <button
            onClick={() => handleSelectTemplate('designer')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-all focus:outline-none ${config.hero.name === 'Clara Sorensen' ? 'bg-indigo-950/20 border-indigo-500/45 text-indigo-400' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-300'}`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Designer</span>
          </button>

          <button
            onClick={() => handleSelectTemplate('creative')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-all focus:outline-none ${config.hero.name === 'Dr. Evelyn Chen' ? 'bg-indigo-950/20 border-indigo-500/45 text-indigo-400' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-300'}`}
          >
            <LineChart className="w-3.5 h-3.5" />
            <span>Data Scientist</span>
          </button>
        </div>

        {/* Core compile and action buttons */}
        <div className="flex items-center gap-3">
          {/* Output view togglers */}
          <div className="flex bg-slate-900/50 border border-slate-800 rounded-xl p-1 select-none">
            <button
              onClick={() => setRightTab('preview')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all focus:outline-none ${rightTab === 'preview' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Live Preview</span>
            </button>
            <button
              onClick={() => setRightTab('code')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all focus:outline-none ${rightTab === 'code' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>View Source Code</span>
            </button>
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4.5 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/15 transition-all cursor-pointer focus:outline-none border border-indigo-500/40"
          >
            <Download className="w-4 h-4" />
            <span>Download HTML Portfolio</span>
          </button>
        </div>
      </header>

      {/* Split Workstation Pane Container */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-5 p-5 min-h-0">
        
        {/* LEFT PANE (Take 5 cols on xl): CONFIGURATION EDITOR */}
        <section className="xl:col-span-5 h-[calc(100vh-130px)] xl:h-auto min-h-[500px]">
          <Sidebar config={config} onChange={setConfig} />
        </section>

        {/* RIGHT PANE (Take 7 cols on xl): SIMULATED OUTPUT PREVIEW OR RAW SOURCE */}
        <section className="xl:col-span-7 h-[calc(100vh-130px)] xl:h-auto min-h-[500px]">
          {rightTab === 'preview' ? (
            <Preview htmlCode={generatedHtml} />
          ) : (
            <CodeViewer htmlCode={generatedHtml} />
          )}
        </section>

      </main>
    </div>
  );
}
