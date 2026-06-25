import { useState } from 'react';
import { Copy, Check, FileCode, Info } from 'lucide-react';

interface CodeViewerProps {
  htmlCode: string;
}

export default function CodeViewer({ htmlCode }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <FileCode className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-200">Generated static-portfolio.html</h4>
            <p className="text-[10px] font-mono text-slate-500">Self-contained • Responsive • Zero Hosting Fees</p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white transition-all focus:outline-none"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Deployment & Setup Quick Instructions Info box */}
      <div className="p-4 bg-indigo-950/20 border-b border-slate-800/80 flex gap-3 text-slate-300">
        <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-medium text-slate-200">How to use this file:</p>
          <ol className="list-decimal pl-4 space-y-1 text-slate-400 font-sans">
            <li>Click <strong>&quot;Download HTML Portfolio&quot;</strong> in the top header or copy this code into a file named <code className="text-indigo-300 font-mono">portfolio.html</code>.</li>
            <li>Double-click the file to open it in Chrome, Safari, or Firefox locally on your computer—it works completely offline!</li>
            <li>To go live for free, simply drag this file into <a href="https://tiny.host" target="_blank" rel="noreferrer" className="text-primary hover:underline font-medium">Tiny.host</a>, <a href="https://pages.github.com" target="_blank" rel="noreferrer" className="text-primary hover:underline font-medium">GitHub Pages</a>, or <a href="https://netlify.com" target="_blank" rel="noreferrer" className="text-primary hover:underline font-medium">Netlify Drop</a>.</li>
          </ol>
        </div>
      </div>

      {/* Code Editor block */}
      <div className="flex-1 overflow-auto relative p-5 bg-slate-950 font-mono text-xs text-slate-300">
        <pre className="overflow-x-auto whitespace-pre leading-relaxed select-all">
          <code>{htmlCode}</code>
        </pre>
      </div>
    </div>
  );
}
