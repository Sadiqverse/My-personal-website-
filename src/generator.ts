import { PortfolioConfig, PortfolioTheme } from './types';
import { THEMES } from './templates';

// Helper to generate dynamic themed inline SVGs for project placeholders
function getSvgPattern(style: string, primaryColor: string): string {
  const color = primaryColor || '#6366f1';
  switch (style) {
    case 'code':
      return `
      <svg class="w-full h-full" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" fill="#0b0f19" />
        <circle cx="20" cy="20" r="6" fill="#ef4444" />
        <circle cx="40" cy="20" r="6" fill="#f59e0b" />
        <circle cx="60" cy="20" r="6" fill="#10b981" />
        <rect x="15" y="45" width="220" height="10" rx="4" fill="${color}" opacity="0.3" />
        <rect x="15" y="65" width="140" height="10" rx="4" fill="#38bdf8" opacity="0.4" />
        <rect x="35" y="85" width="180" height="10" rx="4" fill="#a78bfa" opacity="0.4" />
        <rect x="55" y="105" width="240" height="10" rx="4" fill="${color}" opacity="0.5" />
        <rect x="55" y="125" width="100" height="10" rx="4" fill="#e879f9" opacity="0.4" />
        <rect x="35" y="145" width="190" height="10" rx="4" fill="#38bdf8" opacity="0.5" />
        <rect x="15" y="165" width="80" height="10" rx="4" fill="#10b981" opacity="0.4" />
      </svg>`;
    case 'circuit':
      return `
      <svg class="w-full h-full" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" fill="#090d16" />
        <path d="M 50 100 L 150 100 L 200 50 L 300 50 L 350 100" stroke="${color}" stroke-width="2" stroke-dasharray="4 4" opacity="0.6" />
        <path d="M 100 150 L 200 150 L 250 100 L 350 100" stroke="${color}" stroke-width="1.5" opacity="0.4" />
        <circle cx="50" cy="100" r="5" fill="${color}" />
        <circle cx="150" cy="100" r="4" fill="${color}" />
        <circle cx="200" cy="50" r="4" fill="${color}" />
        <circle cx="300" cy="50" r="4" fill="${color}" />
        <circle cx="350" cy="100" r="6" fill="${color}" />
        <circle cx="100" cy="150" r="4" fill="${color}" opacity="0.7" />
        <circle cx="200" cy="150" r="4" fill="${color}" opacity="0.7" />
        <circle cx="250" cy="100" r="4" fill="${color}" opacity="0.7" />
      </svg>`;
    case 'chart':
      return `
      <svg class="w-full h-full" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" fill="#0d1117" />
        <path d="M 50 150 Q 100 80 150 120 T 250 60 T 350 100" fill="none" stroke="${color}" stroke-width="3" />
        <path d="M 50 150 Q 100 80 150 120 T 250 60 T 350 100 L 350 180 L 50 180 Z" fill="url(#chartGrad)" opacity="0.15" />
        <line x1="50" y1="180" x2="350" y2="180" stroke="#334155" stroke-width="1.5" />
        <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" stroke-width="1.5" />
        <circle cx="150" cy="120" r="5" fill="${color}" />
        <circle cx="250" cy="60" r="5" fill="${color}" />
        <circle cx="350" cy="100" r="5" fill="${color}" />
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}" />
            <stop offset="100%" stop-color="${color}" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>`;
    case 'abstract':
      return `
      <svg class="w-full h-full" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" fill="#0f172a" />
        <circle cx="120" cy="100" r="60" fill="url(#absGrad1)" opacity="0.8" />
        <rect x="200" y="40" width="100" height="100" rx="16" fill="url(#absGrad2)" transform="rotate(15 250 90)" opacity="0.6" />
        <circle cx="280" cy="130" r="30" fill="${color}" opacity="0.3" />
        <defs>
          <linearGradient id="absGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${color}" />
            <stop offset="100%" stop-color="#3b82f6" />
          </linearGradient>
          <linearGradient id="absGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8b5cf6" />
            <stop offset="100%" stop-color="${color}" />
          </linearGradient>
        </defs>
      </svg>`;
    case 'gradient':
    default:
      return `
      <svg class="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${color}" />
            <stop offset="100%" stop-color="#3b82f6" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#mainGrad)" />
        <circle cx="300" cy="50" r="80" fill="white" opacity="0.08" />
        <circle cx="100" cy="150" r="120" fill="black" opacity="0.1" />
      </svg>`;
  }
}

// Generate the beautiful self-contained static portfolio file
export function generatePortfolioHtml(config: PortfolioConfig): string {
  const theme = THEMES.find(t => t.id === config.themeId) || THEMES[0];
  const { hero, about, projects, blogs } = config;

  // Extract distinct tech categories for project filtering tabs
  const projectCategories = Array.from(new Set(projects.map(p => p.category).filter(Boolean)));
  
  // Format avatar preview
  let avatarSvg = '';
  if (hero.avatarStyle === 'initials') {
    const initials = hero.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    avatarSvg = `
    <div class="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center text-white text-3xl md:text-4xl font-bold font-sans shadow-lg select-none" style="background: linear-gradient(135deg, ${hero.avatarColor || '#6366f1'} 0%, #3b82f6 100%)">
      ${initials}
    </div>`;
  } else if (hero.avatarStyle === 'tech') {
    avatarSvg = `
    <div class="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-slate-700/50 flex items-center justify-center bg-slate-900 shadow-xl overflow-hidden relative">
      <div class="absolute inset-0 bg-grid-pattern opacity-15"></div>
      <svg class="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="color: ${hero.avatarColor}">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    </div>`;
  } else if (hero.avatarStyle === 'creative') {
    avatarSvg = `
    <div class="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center bg-slate-900 shadow-xl overflow-hidden relative" style="border: 3px solid ${hero.avatarColor}">
      <div class="w-20 h-20 rounded-full bg-gradient-to-tr from-fuchsia-500 via-purple-500 to-indigo-500 animate-pulse opacity-80 filter blur-sm"></div>
      <svg class="w-12 h-12 text-white absolute" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-1.124 2.25 2.25 0 0 1 2.4-2.245 4.5 4.5 0 0 0 8.4-1.124 2.25 2.25 0 0 1 2.4 2.245 4.5 4.5 0 0 0 8.4-1.124 2.25 2.25 0 0 1-2.4-2.245 3 3 0 0 0-5.78-1.128m0 0a15.6 15.6 0 0 1-4.73 0m4.73 0a15.6 15.6 0 0 0-4.73 0" />
      </svg>
    </div>`;
  } else if (hero.avatarStyle === 'minimalist') {
    avatarSvg = `
    <div class="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center bg-zinc-800 shadow-xl overflow-hidden border border-zinc-700/50">
      <svg class="w-12 h-12 text-zinc-400" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    </div>`;
  } else {
    // Default gradient
    avatarSvg = `
    <div class="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-lg animate-spin-slow"></div>`;
  }

  // Generate skills HTML grouped by category
  const categories = Array.from(new Set(about.skills.map(s => s.category).filter(Boolean)));
  let skillsHtml = '';
  if (about.skills.length > 0) {
    skillsHtml = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      ${categories.map(cat => `
        <div class="bg-cardbg border border-bordercol rounded-2xl p-6 shadow-sm">
          <h4 class="text-lg font-bold font-sans text-primary mb-4">${cat}</h4>
          <div class="space-y-4">
            ${about.skills.filter(s => s.category === cat).map(s => `
              <div>
                <div class="flex justify-between text-xs font-mono mb-1">
                  <span class="text-text/90">${s.name}</span>
                  <span class="text-text/60">${s.level}%</span>
                </div>
                <div class="w-full bg-bordercol h-1.5 rounded-full overflow-hidden">
                  <div class="bg-primary h-full rounded-full transition-all duration-1000" style="width: ${s.level}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>`;
  }

  // Generate Experience HTML
  let experienceHtml = '';
  if (about.experience.length > 0) {
    experienceHtml = `
    <div class="relative border-l border-bordercol ml-4 md:ml-8 pl-6 md:pl-8 space-y-10">
      ${about.experience.map(exp => `
        <div class="relative group">
          <!-- Timeline dot -->
          <div class="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-bg group-hover:bg-primary transition-colors"></div>
          
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-2">
            <h4 class="text-lg font-bold font-sans text-text">${exp.role}</h4>
            <span class="text-xs font-mono bg-bordercol text-text/70 px-2.5 py-1 rounded-full w-max">${exp.duration}</span>
          </div>
          <div class="text-sm font-sans text-primary font-medium mb-3">${exp.company}</div>
          <p class="text-sm text-text/70 leading-relaxed font-sans">${exp.description}</p>
        </div>
      `).join('')}
    </div>`;
  }

  // Generate Education HTML
  let educationHtml = '';
  if (about.education.length > 0) {
    educationHtml = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      ${about.education.map(edu => `
        <div class="bg-cardbg border border-bordercol rounded-2xl p-6 shadow-sm">
          <span class="text-xs font-mono text-primary font-medium">${edu.year}</span>
          <h4 class="text-base font-bold font-sans text-text mt-2 mb-1">${edu.degree}</h4>
          <p class="text-sm text-text/60 font-sans">${edu.school}</p>
        </div>
      `).join('')}
    </div>`;
  }

  // Projects JSON for client side filter scripts
  const projectsJson = JSON.stringify(projects.map(p => ({
    id: p.id,
    title: p.title,
    description: p.description,
    tech: p.tech,
    link: p.link,
    github: p.github,
    category: p.category
  })));

  // Blogs JSON for client side full reading scripts
  const blogsJson = JSON.stringify(blogs.map(b => ({
    id: b.id,
    title: b.title,
    excerpt: b.excerpt,
    content: b.content,
    date: b.date,
    readTime: b.readTime,
    category: b.category
  })));

  // Dynamic font imports and fallback setup
  let fontImport = '';
  if (theme.fontSans === 'Space Grotesk') {
    fontImport = `<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">`;
  } else if (theme.fontSans === 'Playfair Display') {
    fontImport = `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">`;
  } else if (theme.fontSans === 'Outfit') {
    fontImport = `<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">`;
  } else if (theme.fontSans === 'JetBrains Mono') {
    fontImport = `<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&display=swap" rel="stylesheet">`;
  } else {
    fontImport = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">`;
  }

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${hero.name} | ${hero.title}</title>
  
  <!-- Font integration -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ${fontImport}

  <!-- Tailwind CSS Play CDN -->
  <script src="https://cdn.tailwindcss.com"></script>

  <!-- Configure Tailwind to use our custom themes and selected fonts -->
  <script>
    tailwind.config = {
      darkMode: '${theme.isDark ? 'class' : 'media'}',
      theme: {
        extend: {
          colors: {
            primary: '${theme.primaryHex}',
            bg: '${theme.bgHex}',
            text: '${theme.textHex}',
            cardbg: '${theme.cardBgHex}',
            bordercol: '${theme.borderHex}'
          },
          fontFamily: {
            sans: ['${theme.fontSans}', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
          },
          animation: {
            'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
            'spin-slow': 'spin 12s linear infinite',
          },
          keyframes: {
            fadeInUp: {
              '0%': { opacity: '0', transform: 'translateY(15px)' },
              '100%': { opacity: '1', transform: 'translateY(0)' },
            }
          }
        }
      }
    }
  </script>

  <!-- Custom styles that cannot be easily done with tailwind utility classes -->
  <style>
    body {
      background-color: ${theme.bgHex};
      color: ${theme.textHex};
      font-family: '${theme.fontSans}', ui-sans-serif, system-ui, sans-serif;
    }

    /* Custom elegant scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: ${theme.bgHex};
    }
    ::-webkit-scrollbar-thumb {
      background: ${theme.borderHex};
      border-radius: 99px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: ${theme.primaryHex};
    }

    /* Selection styling */
    ::selection {
      background-color: ${theme.primaryHex};
      color: #ffffff;
    }

    /* Grid background patterns for ambient feel */
    .bg-grid-pattern {
      background-size: 24px 24px;
      background-image: linear-gradient(to right, ${theme.borderHex}50 1px, transparent 1px),
                        linear-gradient(to bottom, ${theme.borderHex}50 1px, transparent 1px);
    }
  </style>
</head>
<body class="min-h-screen relative selection:bg-primary selection:text-white antialiased transition-colors duration-300">

  <!-- Ambient background layout grid effect -->
  <div class="fixed inset-0 bg-grid-pattern opacity-10 pointer-events-none z-0"></div>

  <!-- Ambient glowing spheres (for dark mode) -->
  ${theme.isDark ? `
  <div class="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none z-0"></div>
  <div class="fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[150px] pointer-events-none z-0"></div>
  ` : ''}

  <!-- Header Section -->
  <header id="main-header" class="sticky top-0 z-40 w-full transition-all duration-300 border-b border-transparent">
    <div class="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
      <a href="#home" class="text-lg md:text-xl font-bold font-sans tracking-tight text-text hover:text-primary transition-colors">
        ${hero.name}
      </a>
      
      <!-- Desktop Navigation Menu -->
      <nav class="hidden md:flex items-center space-x-8">
        <a href="#home" class="text-sm font-sans font-medium text-text/70 hover:text-primary transition-colors">Home</a>
        <a href="#about" class="text-sm font-sans font-medium text-text/70 hover:text-primary transition-colors">About</a>
        <a href="#portfolio" class="text-sm font-sans font-medium text-text/70 hover:text-primary transition-colors">Portfolio</a>
        <a href="#blog" class="text-sm font-sans font-medium text-text/70 hover:text-primary transition-colors">Blog</a>
        <a href="#contact" class="text-sm font-sans font-medium text-text/70 hover:text-primary transition-colors">Contact</a>
        <a href="${hero.resumeUrl}" class="bg-primary hover:opacity-90 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all">
          Resume
        </a>
      </nav>

      <!-- Mobile burger button -->
      <button id="mobile-menu-btn" class="md:hidden p-2 text-text/80 hover:text-primary transition-colors focus:outline-none" aria-label="Toggle Mobile Menu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path id="burger-icon" stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          <path id="close-icon" class="hidden" stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Drawer Menu -->
    <div id="mobile-drawer" class="hidden md:hidden fixed inset-x-0 top-16 bg-bg/95 backdrop-blur-md border-b border-bordercol py-6 px-6 shadow-xl transition-all duration-300 z-50">
      <nav class="flex flex-col space-y-4">
        <a href="#home" class="mobile-nav-link text-base font-sans font-medium text-text/80 hover:text-primary py-1 transition-colors">Home</a>
        <a href="#about" class="mobile-nav-link text-base font-sans font-medium text-text/80 hover:text-primary py-1 transition-colors">About</a>
        <a href="#portfolio" class="mobile-nav-link text-base font-sans font-medium text-text/80 hover:text-primary py-1 transition-colors">Portfolio</a>
        <a href="#blog" class="mobile-nav-link text-base font-sans font-medium text-text/80 hover:text-primary py-1 transition-colors">Blog</a>
        <a href="#contact" class="mobile-nav-link text-base font-sans font-medium text-text/80 hover:text-primary py-1 transition-colors">Contact</a>
        <hr class="border-bordercol my-2">
        <a href="${hero.resumeUrl}" class="bg-primary text-center hover:opacity-90 text-white text-sm font-semibold py-3 rounded-xl shadow-md transition-all">
          Resume
        </a>
      </nav>
    </div>
  </header>

  <main class="relative z-10">

    <!-- Hero / Home Section -->
    <section id="home" class="min-h-[calc(100vh-80px)] flex items-center justify-center py-12 md:py-20">
      <div class="max-w-4xl mx-auto px-6 text-center animate-fade-in-up">
        <!-- Avatar Placement -->
        <div class="flex justify-center mb-8">
          ${avatarSvg}
        </div>
        
        <!-- Location metadata tag -->
        <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-bordercol border border-bordercol/30 rounded-full text-xs font-mono text-text/80 mb-6 select-none">
          <svg class="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          ${hero.location}
        </div>

        <h1 class="text-4xl md:text-6xl font-extrabold font-sans tracking-tight text-text mb-4">
          Hello, I'm <span class="text-primary">${hero.name}</span>
        </h1>
        <h2 class="text-xl md:text-2xl font-semibold font-sans text-text/70 mb-6">
          ${hero.title}
        </h2>
        <p class="text-base md:text-lg text-text/60 max-w-xl mx-auto leading-relaxed font-sans mb-8">
          ${hero.bio}
        </p>

        <!-- Social Icons / Links -->
        <div class="flex items-center justify-center gap-5 mb-10">
          ${hero.github && hero.github !== '#' ? `
          <a href="${hero.github}" target="_blank" rel="noopener noreferrer" class="p-3 bg-cardbg border border-bordercol rounded-xl text-text/70 hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all shadow-sm" aria-label="GitHub">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/>
            </svg>
          </a>` : ''}

          ${hero.linkedin && hero.linkedin !== '#' ? `
          <a href="${hero.linkedin}" target="_blank" rel="noopener noreferrer" class="p-3 bg-cardbg border border-bordercol rounded-xl text-text/70 hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all shadow-sm" aria-label="LinkedIn">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>` : ''}

          ${hero.twitter && hero.twitter !== '#' ? `
          <a href="${hero.twitter}" target="_blank" rel="noopener noreferrer" class="p-3 bg-cardbg border border-bordercol rounded-xl text-text/70 hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all shadow-sm" aria-label="Twitter">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </a>` : ''}

          ${hero.email ? `
          <a href="mailto:${hero.email}" class="p-3 bg-cardbg border border-bordercol rounded-xl text-text/70 hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all shadow-sm" aria-label="Email">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </a>` : ''}
        </div>

        <!-- Call to Action Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#portfolio" class="w-full sm:w-auto bg-primary text-white font-medium px-8 py-3.5 rounded-xl hover:opacity-95 shadow-lg transition-all text-sm">
            View Work
          </a>
          <a href="#contact" class="w-full sm:w-auto bg-cardbg border border-bordercol text-text/90 font-medium px-8 py-3.5 rounded-xl hover:bg-bordercol/50 transition-all text-sm">
            Contact Me
          </a>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 border-t border-bordercol/30">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-xs font-mono uppercase tracking-widest text-primary mb-3">Biography</h2>
          <h3 class="text-3xl md:text-4xl font-extrabold font-sans text-text">About Me</h3>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          <div class="lg:col-span-2">
            <h4 class="text-xl font-bold font-sans text-text mb-4">My Story</h4>
            <p class="text-text/70 leading-relaxed font-sans text-base mb-6">
              ${about.extendedBio || hero.bio}
            </p>
          </div>
          <div class="bg-cardbg border border-bordercol rounded-2xl p-6 h-fit">
            <h4 class="text-sm font-mono uppercase tracking-widest text-primary mb-4">Personal Info</h4>
            <ul class="space-y-4 text-sm font-sans">
              <li class="flex flex-col">
                <span class="text-text/50 text-xs font-mono">Location</span>
                <span class="text-text/95 mt-0.5">${hero.location}</span>
              </li>
              <li class="flex flex-col">
                <span class="text-text/50 text-xs font-mono">Contact Email</span>
                <span class="text-text/95 mt-0.5">${hero.email}</span>
              </li>
              <li class="flex flex-col">
                <span class="text-text/50 text-xs font-mono">Services</span>
                <span class="text-text/95 mt-0.5">Consulting, Web Development, Architecture</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Tab container for Skills vs Timeline -->
        <div class="space-y-10">
          <!-- Navigation Tabs -->
          <div class="flex border-b border-bordercol max-w-max mx-auto mb-10 select-none">
            <button id="tab-skills-btn" class="px-6 py-3 font-sans font-medium text-sm text-primary border-b-2 border-primary focus:outline-none transition-all">
              Skills & Expertise
            </button>
            <button id="tab-timeline-btn" class="px-6 py-3 font-sans font-medium text-sm text-text/60 border-b-2 border-transparent hover:text-text focus:outline-none transition-all">
              Experience & Education
            </button>
          </div>

          <!-- Skills Content Panel -->
          <div id="panel-skills" class="block transition-opacity duration-300">
            ${skillsHtml || `<p class="text-center text-text/50 font-sans py-6">No skills specified yet.</p>`}
          </div>

          <!-- Timeline (Experience/Education) Panel -->
          <div id="panel-timeline" class="hidden transition-opacity duration-300 space-y-12">
            <div>
              <h3 class="text-xl font-bold font-sans text-text mb-8 text-center md:text-left">Work History</h3>
              ${experienceHtml || `<p class="text-center text-text/50 font-sans py-4">No experience items listed.</p>`}
            </div>
            
            <hr class="border-bordercol">
            
            <div>
              <h3 class="text-xl font-bold font-sans text-text mb-8 text-center md:text-left">Education</h3>
              ${educationHtml || `<p class="text-center text-text/50 font-sans py-4">No education items listed.</p>`}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio Section -->
    <section id="portfolio" class="py-20 border-t border-bordercol/30">
      <div class="max-w-5xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-xs font-mono uppercase tracking-widest text-primary mb-3">Showcase</h2>
          <h3 class="text-3xl md:text-4xl font-extrabold font-sans text-text">Selected Projects</h3>
        </div>

        <!-- Filter tabs navigation -->
        ${projectCategories.length > 0 ? `
        <div class="flex flex-wrap items-center justify-center gap-2 mb-12 select-none">
          <button class="filter-btn px-4 py-2 rounded-xl text-xs font-mono bg-primary text-white border border-primary transition-all shadow-sm focus:outline-none" data-category="all">
            All Work
          </button>
          ${projectCategories.map(cat => `
            <button class="filter-btn px-4 py-2 rounded-xl text-xs font-mono bg-cardbg border border-bordercol text-text/70 hover:border-text/30 transition-all focus:outline-none" data-category="${cat}">
              ${cat}
            </button>
          `).join('')}
        </div>` : ''}

        <!-- Project grid -->
        <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${projects.map((proj, idx) => {
            const svgPattern = getSvgPattern(proj.imageStyle || 'gradient', theme.primaryHex);
            return `
            <div class="project-card bg-cardbg border border-bordercol rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300" data-category="${proj.category || ''}">
              <!-- Thumbnail -->
              <div class="h-44 overflow-hidden relative border-b border-bordercol bg-slate-950">
                ${svgPattern}
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  ${proj.link && proj.link !== '#' ? `
                  <a href="${proj.link}" class="p-2.5 bg-white/95 text-slate-900 rounded-lg hover:scale-105 transition-transform" aria-label="Live Demo">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>` : ''}
                  ${proj.github && proj.github !== '#' ? `
                  <a href="${proj.github}" target="_blank" class="p-2.5 bg-white/95 text-slate-900 rounded-lg hover:scale-105 transition-transform" aria-label="GitHub Repository">
                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/>
                    </svg>
                  </a>` : ''}
                </div>
              </div>
              
              <!-- Meta content details -->
              <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-[10px] font-mono tracking-wider uppercase text-primary bg-primary/10 px-2 py-0.5 rounded-md">${proj.category || 'General'}</span>
                  </div>
                  <h4 class="text-base font-bold font-sans text-text group-hover:text-primary transition-colors mb-2">${proj.title}</h4>
                  <p class="text-sm text-text/70 leading-relaxed font-sans mb-4 line-clamp-3">${proj.description}</p>
                </div>
                
                <!-- Technologies badge chips -->
                <div class="flex flex-wrap gap-1.5 mt-auto">
                  ${proj.tech.map(t => `<span class="text-[10px] font-mono text-text/60 bg-bordercol/50 px-2 py-0.5 rounded-md">${t}</span>`).join('')}
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </section>

    <!-- Blog Section -->
    <section id="blog" class="py-20 border-t border-bordercol/30">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-xs font-mono uppercase tracking-widest text-primary mb-3">Thoughts</h2>
          <h3 class="text-3xl md:text-4xl font-extrabold font-sans text-text">The Journal</h3>
        </div>

        <!-- Blog post stack -->
        <div class="space-y-6">
          ${blogs.map(blog => `
            <div class="bg-cardbg border border-bordercol rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:border-primary/30 transition-all duration-300">
              <div class="flex-1">
                <div class="flex items-center gap-3 text-xs font-mono text-text/50 mb-3">
                  <span>${blog.date}</span>
                  <span>•</span>
                  <span>${blog.readTime}</span>
                  <span>•</span>
                  <span class="text-primary bg-primary/10 px-2 py-0.5 rounded-md">${blog.category}</span>
                </div>
                <h4 class="text-lg md:text-xl font-bold font-sans text-text hover:text-primary transition-colors mb-3">${blog.title}</h4>
                <p class="text-sm text-text/70 leading-relaxed font-sans mb-4">${blog.excerpt}</p>
                <button class="read-blog-btn inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:gap-2.5 transition-all focus:outline-none" data-id="${blog.id}">
                  Read Full Post 
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-20 border-t border-bordercol/30">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-xs font-mono uppercase tracking-widest text-primary mb-3">Get In Touch</h2>
          <h3 class="text-3xl md:text-4xl font-extrabold font-sans text-text">Let's Connect</h3>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <!-- Information Details -->
          <div class="lg:col-span-2 space-y-8">
            <div>
              <h4 class="text-lg font-bold font-sans text-text mb-3">Conversation Starter</h4>
              <p class="text-sm text-text/70 leading-relaxed font-sans mb-6">
                Have an exciting project idea, looking for a consultation, or just want to chat? Send a message and let's create something stellar together.
              </p>
            </div>
            
            <div class="space-y-4">
              <div class="flex items-center gap-4 bg-cardbg border border-bordercol rounded-2xl p-4 shadow-sm">
                <div class="p-3 bg-primary/10 rounded-xl text-primary">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <span class="text-text/50 text-[10px] font-mono block">Direct Email</span>
                  <a href="mailto:${hero.email}" class="text-sm font-sans font-medium text-text hover:text-primary transition-colors">${hero.email}</a>
                </div>
              </div>

              <div class="flex items-center gap-4 bg-cardbg border border-bordercol rounded-2xl p-4 shadow-sm">
                <div class="p-3 bg-primary/10 rounded-xl text-primary">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </div>
                <div>
                  <span class="text-text/50 text-[10px] font-mono block">Based In</span>
                  <span class="text-sm font-sans font-medium text-text">${hero.location}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Interactive form -->
          <div class="lg:col-span-3 bg-cardbg border border-bordercol rounded-2xl p-6 md:p-8 shadow-sm">
            <!-- Contact Success State -->
            <div id="contact-success" class="hidden text-center py-8">
              <div class="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <h4 class="text-lg font-bold font-sans text-text mb-2">Message Sent Successfully!</h4>
              <p class="text-sm text-text/60 font-sans max-w-xs mx-auto mb-6">
                Thank you for reaching out. I've received your submission and will respond as soon as possible.
              </p>
              <button id="reset-contact-btn" class="text-xs font-mono text-primary hover:underline focus:outline-none">
                Send Another Message
              </button>
            </div>

            <!-- Form Element -->
            <form id="portfolio-contact-form" class="space-y-5">
              <div>
                <label for="form-name" class="block text-xs font-mono text-text/70 mb-1.5">Your Name</label>
                <input type="text" id="form-name" required class="w-full bg-bg border border-bordercol rounded-xl px-4 py-3 text-sm text-text placeholder-text/40 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe">
              </div>

              <div>
                <label for="form-email" class="block text-xs font-mono text-text/70 mb-1.5">Email Address</label>
                <input type="email" id="form-email" required class="w-full bg-bg border border-bordercol rounded-xl px-4 py-3 text-sm text-text placeholder-text/40 focus:outline-none focus:border-primary transition-colors" placeholder="johndoe@example.com">
              </div>

              <div>
                <label for="form-message" class="block text-xs font-mono text-text/70 mb-1.5">Message Content</label>
                <textarea id="form-message" required rows="4" class="w-full bg-bg border border-bordercol rounded-xl px-4 py-3 text-sm text-text placeholder-text/40 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Let's build something..."></textarea>
              </div>

              <button type="submit" class="w-full bg-primary text-white font-medium py-3.5 rounded-xl hover:opacity-95 shadow-md transition-all text-sm flex items-center justify-center gap-2">
                Send Message
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- Footer Section -->
  <footer class="border-t border-bordercol/30 bg-bg z-10 relative">
    <div class="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="text-sm font-sans text-text/50 text-center md:text-left">
        &copy; <span id="current-year">2026</span> ${hero.name}. All rights reserved.
      </div>
      
      <div class="flex items-center gap-6 text-xs font-mono text-text/50">
        <a href="#home" class="hover:text-primary transition-colors">Back to Top</a>
        <span>•</span>
        <span>Made with Static Portfolio Website Generator</span>
      </div>
    </div>
  </footer>

  <!-- Floating Back to Top Button -->
  <button id="back-to-top" class="fixed bottom-6 right-6 p-3 bg-primary text-white rounded-xl shadow-lg hover:scale-105 opacity-0 pointer-events-none transition-all duration-300 z-30" aria-label="Scroll to top">
    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
    </svg>
  </button>

  <!-- Fullscreen Blog Reading Modal -->
  <div id="blog-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 opacity-0 pointer-events-none transition-all duration-300">
    <div class="bg-cardbg border border-bordercol w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] scale-95 transition-all duration-300">
      <!-- Modal Header -->
      <div class="p-6 border-b border-bordercol flex items-center justify-between">
        <div id="modal-blog-meta" class="text-xs font-mono text-text/50"></div>
        <button id="close-modal-btn" class="p-2 text-text/60 hover:text-text hover:bg-bordercol/50 rounded-lg transition-colors" aria-label="Close Modal">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <!-- Modal Content (Scrollable) -->
      <div class="p-6 md:p-8 overflow-y-auto flex-1 space-y-4">
        <h3 id="modal-blog-title" class="text-2xl md:text-3xl font-extrabold font-sans text-text"></h3>
        <hr class="border-bordercol my-4">
        <div id="modal-blog-content" class="text-text/80 text-sm md:text-base leading-relaxed font-sans space-y-4"></div>
      </div>
    </div>
  </div>

  <!-- Client-Side Core Interactive Logic Script -->
  <script>
    // Embedded Static Data Assets
    const PROJECTS_DATA = ${projectsJson};
    const BLOGS_DATA = ${blogsJson};

    document.addEventListener('DOMContentLoaded', () => {
      
      // Update copyright year
      document.getElementById('current-year').textContent = new Date().getFullYear();

      // --- Header Sticky & Scroll Styling ---
      const header = document.getElementById('main-header');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          header.classList.add('bg-bg/85', 'backdrop-blur-md', 'shadow-sm', 'border-bordercol');
          header.classList.remove('border-transparent');
        } else {
          header.classList.remove('bg-bg/85', 'backdrop-blur-md', 'shadow-sm', 'border-bordercol');
          header.classList.add('border-transparent');
        }
      });

      // --- Back To Top Button ---
      const bttButton = document.getElementById('back-to-top');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
          bttButton.classList.remove('opacity-0', 'pointer-events-none');
          bttButton.classList.add('opacity-100');
        } else {
          bttButton.classList.add('opacity-0', 'pointer-events-none');
          bttButton.classList.remove('opacity-100');
        }
      });
      bttButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // --- Mobile Burger Drawer Toggler ---
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileDrawer = document.getElementById('mobile-drawer');
      const burgerIcon = document.getElementById('burger-icon');
      const closeIcon = document.getElementById('close-icon');

      function toggleMobileMenu() {
        const isClosed = mobileDrawer.classList.contains('hidden');
        if (isClosed) {
          mobileDrawer.classList.remove('hidden');
          burgerIcon.classList.add('hidden');
          closeIcon.classList.remove('hidden');
        } else {
          mobileDrawer.classList.add('hidden');
          burgerIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        }
      }

      mobileMenuBtn.addEventListener('click', toggleMobileMenu);

      // Close drawer when mobile nav link is clicked
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.add('hidden');
          burgerIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        });
      });

      // Close drawer if clicking outside
      document.addEventListener('click', (e) => {
        if (!mobileMenuBtn.contains(e.target) && !mobileDrawer.contains(e.target)) {
          mobileDrawer.classList.add('hidden');
          burgerIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        }
      });


      // --- Tab Navigation Switcher (Skills vs Timeline) ---
      const tabSkillsBtn = document.getElementById('tab-skills-btn');
      const tabTimelineBtn = document.getElementById('tab-timeline-btn');
      const panelSkills = document.getElementById('panel-skills');
      const panelTimeline = document.getElementById('panel-timeline');

      tabSkillsBtn.addEventListener('click', () => {
        tabSkillsBtn.classList.add('text-primary', 'border-primary');
        tabSkillsBtn.classList.remove('text-text/60', 'border-transparent');
        
        tabTimelineBtn.classList.remove('text-primary', 'border-primary');
        tabTimelineBtn.classList.add('text-text/60', 'border-transparent');
        
        panelSkills.classList.remove('hidden');
        panelTimeline.classList.add('hidden');
      });

      tabTimelineBtn.addEventListener('click', () => {
        tabTimelineBtn.classList.add('text-primary', 'border-primary');
        tabTimelineBtn.classList.remove('text-text/60', 'border-transparent');
        
        tabSkillsBtn.classList.remove('text-primary', 'border-primary');
        tabSkillsBtn.classList.add('text-text/60', 'border-transparent');
        
        panelTimeline.classList.remove('hidden');
        panelSkills.classList.add('hidden');
      });


      // --- Project Category Filter Animation ---
      const filterBtns = document.querySelectorAll('.filter-btn');
      const projectCards = document.querySelectorAll('.project-card');

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          // Update active button state
          filterBtns.forEach(b => {
            b.classList.remove('bg-primary', 'text-white', 'border-primary');
            b.classList.add('bg-cardbg', 'text-text/70', 'border-bordercol');
          });
          btn.classList.add('bg-primary', 'text-white', 'border-primary');
          btn.classList.remove('bg-cardbg', 'text-text/70', 'border-bordercol');

          const category = btn.getAttribute('data-category');

          projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
              card.style.opacity = '0';
              card.style.display = 'flex';
              setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
              }, 50);
            } else {
              card.style.opacity = '0';
              card.style.transform = 'scale(0.95)';
              setTimeout(() => {
                card.style.display = 'none';
              }, 250);
            }
          });
        });
      });


      // --- Interactive Blog Reader Modal ---
      const readBlogBtns = document.querySelectorAll('.read-blog-btn');
      const blogModal = document.getElementById('blog-modal');
      const modalInner = blogModal.querySelector('.scale-95');
      const closeModalBtn = document.getElementById('close-modal-btn');
      const modalMeta = document.getElementById('modal-blog-meta');
      const modalTitle = document.getElementById('modal-blog-title');
      const modalContent = document.getElementById('modal-blog-content');

      readBlogBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const blog = BLOGS_DATA.find(b => b.id === id);
          if (blog) {
            modalMeta.textContent = \`\${blog.date} • \${blog.readTime} • \${blog.category}\`;
            modalTitle.textContent = blog.title;
            
            // Render paragraph splits for readability
            modalContent.innerHTML = blog.content.split('\\n\\n').map(p => \`<p class="mb-4 leading-relaxed">\${p}</p>\`).join('');
            
            // Show modal with animation
            blogModal.classList.remove('opacity-0', 'pointer-events-none');
            setTimeout(() => {
              modalInner.classList.remove('scale-95');
              modalInner.classList.add('scale-100');
            }, 10);
            document.body.style.overflow = 'hidden'; // Lock scrolling
          }
        });
      });

      function closeModal() {
        modalInner.classList.remove('scale-100');
        modalInner.classList.add('scale-95');
        blogModal.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = ''; // Unlock scrolling
      }

      closeModalBtn.addEventListener('click', closeModal);
      blogModal.addEventListener('click', (e) => {
        if (e.target === blogModal) {
          closeModal();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !blogModal.classList.contains('opacity-0')) {
          closeModal();
        }
      });


      // --- Local Storage Contact Form persistence & Success state ---
      const contactForm = document.getElementById('portfolio-contact-form');
      const contactSuccess = document.getElementById('contact-success');
      const resetContactBtn = document.getElementById('reset-contact-btn');

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;
        const message = document.getElementById('form-message').value;

        // Retrieve existing submissions or initialize empty array
        const submissions = JSON.parse(localStorage.getItem('portfolio_submissions') || '[]');
        submissions.push({
          name,
          email,
          message,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('portfolio_submissions', JSON.stringify(submissions));

        // Switch visible views
        contactForm.classList.add('hidden');
        contactSuccess.classList.remove('hidden');
      });

      resetContactBtn.addEventListener('click', () => {
        contactForm.reset();
        contactSuccess.classList.add('hidden');
        contactForm.classList.remove('hidden');
      });

    });
  </script>
</body>
</html>
`;
}
