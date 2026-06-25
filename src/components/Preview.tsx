import { useState } from 'react';
import { Monitor, Smartphone, RefreshCw, ExternalLink } from 'lucide-react';

interface PreviewProps {
  htmlCode: string;
}

export default function Preview({ htmlCode }: PreviewProps) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [reloadKey, setReloadKey] = useState(0);

  const handleReload = () => {
    setReloadKey(prev => prev + 1);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
      
      {/* simulated Browser Header controls */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 bg-slate-950 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
          <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
          <span className="w-1.5"></span>
          <button
            onClick={handleReload}
            className="p-1 text-slate-500 hover:text-slate-300 rounded hover:bg-slate-900 transition-colors focus:outline-none"
            title="Reload Preview Sandbox"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mock address bar */}
        <div className="flex-1 max-w-md mx-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-1.5 flex items-center justify-between text-[11px] font-mono text-slate-400 select-all">
            <span className="truncate">https://yourportfolio.github.io/index.html</span>
            <ExternalLink className="w-3 h-3 text-slate-500 hover:text-slate-300 transition-colors shrink-0 cursor-pointer" title="Open in new window (simulated)" />
          </div>
        </div>

        {/* Device Switcher */}
        <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1 select-none">
          <button
            onClick={() => setDevice('desktop')}
            className={`p-2 rounded-lg transition-colors focus:outline-none ${device === 'desktop' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            title="Desktop Mode"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`p-2 rounded-lg transition-colors focus:outline-none ${device === 'mobile' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            title="Mobile Responsiveness Mode"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sandbox frame canvas */}
      <div className="flex-1 bg-slate-950 overflow-hidden flex items-center justify-center p-4">
        {device === 'desktop' ? (
          /* Desktop layout */
          <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-xl relative transition-all duration-300">
            <iframe
              key={reloadKey}
              srcDoc={htmlCode}
              title="Desktop Live Preview"
              className="w-full h-full bg-transparent"
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
        ) : (
          /* Mobile frame layout (iPhone mockup) */
          <div className="w-[375px] h-[720px] max-h-full bg-slate-900 rounded-[38px] border-[10px] border-slate-800 shadow-2xl relative flex flex-col overflow-hidden transition-all duration-300">
            {/* Camera notch notch */}
            <div className="absolute top-0 inset-x-0 h-5 flex items-center justify-center z-20 pointer-events-none">
              <div className="w-24 h-4.5 bg-slate-800 rounded-b-xl"></div>
            </div>
            
            <div className="flex-1 bg-slate-900 rounded-[28px] overflow-hidden relative mt-1">
              <iframe
                key={reloadKey}
                srcDoc={htmlCode}
                title="Mobile Live Preview"
                className="w-full h-full bg-transparent"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
            
            {/* Home indicator bar */}
            <div className="h-4 flex items-center justify-center bg-slate-900 py-1 select-none pointer-events-none">
              <div className="w-28 h-1 bg-slate-700 rounded-full"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
