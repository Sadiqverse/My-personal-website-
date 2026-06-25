import { PortfolioConfig, PortfolioTheme } from './types';

export const THEMES: PortfolioTheme[] = [
  {
    id: 'midnight-tech',
    name: 'Midnight Tech (Dark)',
    primary: 'indigo-500',
    primaryHex: '#6366f1',
    bg: 'slate-950',
    bgHex: '#020617',
    text: 'slate-100',
    textHex: '#f8fafc',
    cardBg: 'slate-900',
    cardBgHex: '#0f172a',
    border: 'slate-800',
    borderHex: '#1e293b',
    fontSans: 'Space Grotesk',
    isDark: true
  },
  {
    id: 'nordic-clean',
    name: 'Nordic Clean (Light)',
    primary: 'sky-600',
    primaryHex: '#0284c7',
    bg: 'zinc-50',
    bgHex: '#fafafa',
    text: 'zinc-900',
    textHex: '#18181b',
    cardBg: 'white',
    cardBgHex: '#ffffff',
    border: 'zinc-200',
    borderHex: '#e4e4e7',
    fontSans: 'Inter',
    isDark: false
  },
  {
    id: 'warm-editorial',
    name: 'Warm Editorial (Sepia)',
    primary: 'amber-700',
    primaryHex: '#b45309',
    bg: 'stone-50',
    bgHex: '#fafaf9',
    text: 'stone-900',
    textHex: '#1c1917',
    cardBg: 'stone-100',
    cardBgHex: '#f5f5f4',
    border: 'stone-200',
    borderHex: '#e7e5e4',
    fontSans: 'Playfair Display',
    isDark: false
  },
  {
    id: 'emerald-forest',
    name: 'Forest Moss (Dark)',
    primary: 'emerald-500',
    primaryHex: '#10b981',
    bg: 'stone-950',
    bgHex: '#0c0a09',
    text: 'stone-100',
    textHex: '#f5f5f4',
    cardBg: 'stone-900',
    cardBgHex: '#1c1917',
    border: 'stone-800',
    borderHex: '#2e2a24',
    fontSans: 'Outfit',
    isDark: true
  },
  {
    id: 'cyber-neon',
    name: 'Cyber Neon (Dark)',
    primary: 'fuchsia-500',
    primaryHex: '#d946ef',
    bg: 'neutral-950',
    bgHex: '#0a0a0a',
    text: 'neutral-100',
    textHex: '#f5f5f5',
    cardBg: 'neutral-900',
    cardBgHex: '#171717',
    border: 'neutral-800',
    borderHex: '#262626',
    fontSans: 'JetBrains Mono',
    isDark: true
  }
];

export const TEMPLATES: Record<string, { name: string; icon: string; config: PortfolioConfig }> = {
  engineer: {
    name: 'Software Engineer',
    icon: 'Terminal',
    config: {
      themeId: 'midnight-tech',
      hero: {
        name: 'Alex Rivera',
        title: 'Full-Stack Software Engineer',
        location: 'San Francisco, CA',
        bio: 'I build scalable web applications, distributed systems, and open-source tools with an emphasis on performance and clean code.',
        avatarStyle: 'tech',
        avatarColor: '#6366f1',
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        email: 'alex.rivera@example.com',
        resumeUrl: '#'
      },
      about: {
        extendedBio: 'I am a passionate software engineer with 5+ years of experience in full-stack development. I enjoy solving complex architectural challenges, optimizing database queries, and creating intuitive user experiences. When I am not writing code, you can find me contributing to open-source software, tinkering with IoT devices, or hiking in the Pacific Northwest.',
        skills: [
          { name: 'TypeScript / React', category: 'Frontend', level: 95 },
          { name: 'Node.js / Express', category: 'Backend', level: 90 },
          { name: 'PostgreSQL / Redis', category: 'Databases', level: 85 },
          { name: 'Docker / Kubernetes', category: 'DevOps', level: 80 },
          { name: 'GraphQL / REST APIs', category: 'Backend', level: 92 },
          { name: 'Tailwind CSS', category: 'Frontend', level: 88 }
        ],
        education: [
          { degree: 'B.S. in Computer Science', school: 'Stanford University', year: '2017 - 2021' },
          { degree: 'Full-Stack Web Immersive', school: 'App Academy', year: '2016' }
        ],
        experience: [
          {
            role: 'Senior Software Engineer',
            company: 'Vortex Systems',
            duration: '2023 - Present',
            description: 'Lead a team of 4 developers building a real-time analytics dashboard. Optimized SQL queries to reduce page-load latency by 45%. Oversaw migration from monolithic Rails backend to scalable Node.js microservices.'
          },
          {
            role: 'Software Engineer',
            company: 'CloudFlow Labs',
            duration: '2021 - 2023',
            description: 'Developed and maintained core React components for a B2B SaaS platform. Integrated third-party stripe payment gateways and Auth0 security protocols. Achieved 98% unit test coverage using Jest.'
          }
        ]
      },
      projects: [
        {
          id: 'proj-1',
          title: 'Chronos Cache',
          description: 'A high-performance in-memory cache system designed for distributed applications. Features asynchronous replication, thread-safe access pools, and LRU eviction scheduling.',
          tech: ['Go', 'Redis', 'gRPC', 'Docker'],
          link: '#',
          github: 'https://github.com',
          category: 'Open Source',
          imageStyle: 'code'
        },
        {
          id: 'proj-2',
          title: 'Zenith Kanban',
          description: 'A highly interactive drag-and-drop project planner featuring real-time multiplayer board sync, task history timelines, and collaborative markdown descriptions.',
          tech: ['React', 'TypeScript', 'WebSockets', 'Tailwind'],
          link: '#',
          github: 'https://github.com',
          category: 'Web App',
          imageStyle: 'abstract'
        },
        {
          id: 'proj-3',
          title: 'Sentient Search',
          description: 'An AI-powered search extension that indexes browser history and uses localized vector embeddings to enable semantic natural language queries.',
          tech: ['Python', 'Gemini API', 'Chrome API', 'VectorDB'],
          link: '#',
          github: 'https://github.com',
          category: 'AI / Tool',
          imageStyle: 'circuit'
        }
      ],
      blogs: [
        {
          id: 'blog-1',
          title: 'Mastering React Server Components',
          excerpt: 'Dive deep into RSC architecture. Learn how to optimize server-side workloads, minimize bundle size, and handle hydration boundaries like a pro.',
          content: 'React Server Components represent a major paradigm shift in how we build React applications. By running component rendering on the server, we drastically reduce the JavaScript shipped to the client, leading to spectacular performance gains. In this guide, we walk through setting up server-only data fetching, passing serialized state across client boundaries, and avoiding common nesting pitfalls.',
          date: 'June 18, 2026',
          readTime: '6 min read',
          category: 'Technical'
        },
        {
          id: 'blog-2',
          title: 'Why I Switched from REST to gRPC for Internal Services',
          excerpt: 'An objective analysis comparing REST endpoints with binary gRPC streaming for microservices, detailing performance benchmarks and schema contracts.',
          content: 'As Vortex Systems scaled, our JSON-over-HTTP internal requests became a bottleneck. Moving to gRPC with Protocol Buffers allowed us to enforce strict API contracts, utilize HTTP/2 multiplexing out of the box, and reduce payload sizes by up to 60%. This post breaks down our network benchmarks, schema design patterns, and migration checklist.',
          date: 'May 04, 2026',
          readTime: '8 min read',
          category: 'Architecture'
        }
      ]
    }
  },
  designer: {
    name: 'UX/UI Designer',
    icon: 'Palette',
    config: {
      themeId: 'nordic-clean',
      hero: {
        name: 'Clara Sorensen',
        title: 'Product & UX/UI Designer',
        location: 'Copenhagen, Denmark',
        bio: 'I craft minimalist, human-centered digital experiences by balancing Scandinavian aesthetic principles with data-driven design structures.',
        avatarStyle: 'creative',
        avatarColor: '#0284c7',
        github: '#',
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        email: 'clara.s@example.com',
        resumeUrl: '#'
      },
      about: {
        extendedBio: 'Hi, I am Clara! I believe that great design is invisible—it guides users intuitively while provoking delight. Over the past six years, I have worked with design studios and tech startups to create mobile apps, design systems, and visual identities. My methodology involves thorough user research, iterative wireframing, high-fidelity interactive prototyping, and rapid usability testing.',
        skills: [
          { name: 'User Experience (UX)', category: 'Design', level: 98 },
          { name: 'Interface Design (UI)', category: 'Design', level: 96 },
          { name: 'Design Systems', category: 'Systems', level: 90 },
          { name: 'Figma Prototyping', category: 'Tools', level: 95 },
          { name: 'User Research', category: 'Design', level: 85 },
          { name: 'HTML / CSS', category: 'Frontend', level: 75 }
        ],
        education: [
          { degree: 'M.A. in Interaction Design', school: 'Royal Danish Academy of Fine Arts', year: '2018 - 2020' },
          { degree: 'B.A. in Communication Design', school: 'Kolding School of Design', year: '2014 - 2017' }
        ],
        experience: [
          {
            role: 'Lead UX Designer',
            company: 'Stellar App Studio',
            duration: '2022 - Present',
            description: 'Oversee UX strategy for consumer-facing FinTech applications. Standardized a cross-platform design system that reduced front-end design debt by 30%. Led qualitative user research with over 100 participants.'
          },
          {
            role: 'Product Designer',
            company: 'Echo Creative',
            duration: '2020 - 2022',
            description: 'Designed key user journeys, interactive wireframes, and final mockups for e-commerce clients. Collaborated directly with engineering teams to ensure pixel-perfect CSS transition implementation.'
          }
        ]
      },
      projects: [
        {
          id: 'proj-1',
          title: 'Hygge Banking App',
          description: 'A completely redesigned banking experience centered around visual calm, financial transparency, and intuitive savings goals for young adults.',
          tech: ['User Research', 'Figma', 'Interactive Prototypes', 'iOS'],
          link: '#',
          github: '#',
          category: 'Mobile App',
          imageStyle: 'gradient'
        },
        {
          id: 'proj-2',
          title: 'Njord Design System',
          description: 'An open-source, highly accessible design tokens and component specification system matching Web Content Accessibility Guidelines (WCAG) AAA compliance.',
          tech: ['Figma', 'Design Tokens', 'Storybook', 'HTML/CSS'],
          link: '#',
          github: '#',
          category: 'Design System',
          imageStyle: 'abstract'
        },
        {
          id: 'proj-3',
          title: 'Saga Audio Reader',
          description: 'A dedicated interactive tablet interface designed for elderly users to enjoy audiobooks, utilizing extra large touch targets and auditory haptic feedback loops.',
          tech: ['Accessibility', 'UX Wireframes', 'Tablet Design'],
          link: '#',
          github: '#',
          category: 'Tablet App',
          imageStyle: 'chart'
        }
      ],
      blogs: [
        {
          id: 'blog-1',
          title: 'The Power of Negative Space in Digital Interfaces',
          excerpt: 'Why white space isn\'t empty space. Learn how typography margins and content breathing room can boost information recall and user calm.',
          content: 'Many designers feel a urge to fill every blank pixel on a screen with content, buttons, or banners. However, negative space (or white space) is one of our most potent design tools. It acts as an active layout separator, guides visual hierarchy, and helps prevent user cognitive overload. In this article, I demonstrate spacing grids and ratio formulas that create immediate harmonic balance in mobile card structures.',
          date: 'April 14, 2026',
          readTime: '5 min read',
          category: 'Design Theory'
        },
        {
          id: 'blog-2',
          title: 'Designing for the Thumb: Modern Mobile Reachability',
          excerpt: 'An anatomical exploration of mobile phone grip styles, illustrating how trigger points have shifted and where primary interactive elements should sit.',
          content: 'With screens routinely exceeding 6 inches, our fingers can no longer easily reach the top corners during single-handed use. Modern interfaces must adapt by placing primary actions, search inputs, and navigation drawers in the lower 40% of the viewport—the natural "thumb zone." This post provides heatmaps and navigation patterns to redesign complex headers into accessible bottom-dock controls.',
          date: 'March 22, 2026',
          readTime: '4 min read',
          category: 'Mobile UX'
        }
      ]
    }
  },
  creative: {
    name: 'Data Scientist',
    icon: 'LineChart',
    config: {
      themeId: 'cyber-neon',
      hero: {
        name: 'Dr. Evelyn Chen',
        title: 'Machine Learning & Data Scientist',
        location: 'Boston, MA',
        bio: 'I extract high-dimensional insights from noisy data structures, train robust predictive models, and craft interactive data stories.',
        avatarStyle: 'minimalist',
        avatarColor: '#d946ef',
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        twitter: '#',
        email: 'evelyn.chen@example.com',
        resumeUrl: '#'
      },
      about: {
        extendedBio: 'I am a PhD computer scientist specializing in deep learning, predictive analytics, and natural language processing. I have spent the last seven years bridging the gap between rigorous academic theory and production-ready enterprise intelligence. My tools of choice include Python, PyTorch, SQL, Pandas, and interactive D3.js visualization engines.',
        skills: [
          { name: 'Python / PyTorch', category: 'ML/AI', level: 96 },
          { name: 'SQL (Postgres/Snowflake)', category: 'Data', level: 92 },
          { name: 'Data Visualization (D3.js)', category: 'Analytics', level: 88 },
          { name: 'Statistical Modeling', category: 'Math', level: 95 },
          { name: 'Pandas / NumPy', category: 'Data', level: 94 },
          { name: 'Cloud ML (GCP/AWS)', category: 'DevOps', level: 82 }
        ],
        education: [
          { degree: 'Ph.D. in Computer Science (ML Focus)', school: 'MIT', year: '2016 - 2021' },
          { degree: 'M.S. in Applied Statistics', school: 'Columbia University', year: '2014 - 2016' }
        ],
        experience: [
          {
            role: 'Lead ML Scientist',
            company: 'Helix Genomics',
            duration: '2022 - Present',
            description: 'Designed convolutional deep architectures to classify nucleotide sequences, improving classification accuracy by 14% compared to baseline models. Scaled model training jobs over multi-node GPU clusters using Kubernetes.'
          },
          {
            role: 'Senior Data Scientist',
            company: 'AeroData Tech',
            duration: '2021 - 2022',
            description: 'Deployed time-series forecasting models to predict aircraft component wear, reducing unscheduled runway maintenance by $1.2M annually. Developed custom Streamlit and D3 exploratory dashboards for operators.'
          }
        ]
      },
      projects: [
        {
          id: 'proj-1',
          title: 'NeuroMap Visualizer',
          description: 'An interactive high-dimensional embedding projector that uses t-SNE and UMAP algorithms to display neural network weight maps directly in the browser.',
          tech: ['Python', 'D3.js', 'WebAssembly', 'SciPy'],
          link: '#',
          github: 'https://github.com',
          category: 'Data viz',
          imageStyle: 'chart'
        },
        {
          id: 'proj-2',
          title: 'Aura NLP Transformer',
          description: 'A pre-trained transformer model optimized for analyzing customer support feedback sentiment in multiple languages with token-level highlights.',
          tech: ['PyTorch', 'Transformers', 'FastAPI', 'HuggingFace'],
          link: '#',
          github: 'https://github.com',
          category: 'Machine Learning',
          imageStyle: 'circuit'
        },
        {
          id: 'proj-3',
          title: 'AquaFlow Predictor',
          description: 'A time-series regression suite incorporating LSTM cells and historical weather inputs to accurately forecast city reservoir water discharge heights.',
          tech: ['Python', 'TensorFlow', 'PostgreSQL', 'Grafana'],
          link: '#',
          github: 'https://github.com',
          category: 'Time Series',
          imageStyle: 'gradient'
        }
      ],
      blogs: [
        {
          id: 'blog-1',
          title: 'Demystifying t-SNE vs UMAP Dimensional Reduction',
          excerpt: 'A mathematical comparison of global versus local neighborhood preservation in projection algorithms, with intuitive dynamic examples.',
          content: 'High-dimensional data can be incredibly difficult for humans to comprehend. Projection algorithms like t-SNE (t-Distributed Stochastic Neighbor Embedding) and UMAP (Uniform Manifold Approximation and Projection) are vital tools for visual mapping. However, they preserve different aspects of the underlying geometry. This post explores how perplexity and minimum distance variables impact cluster formations, helping you choose the correct approach.',
          date: 'May 28, 2026',
          readTime: '7 min read',
          category: 'Data Science'
        },
        {
          id: 'blog-2',
          title: 'Understanding Backpropagation from First Principles',
          excerpt: 'No libraries, no shortcuts. We derive partial derivatives and build a multi-layer perceptron neural network from scratch in pure NumPy.',
          content: 'While PyTorch makes model design trivial, relying solely on high-level abstractions can leave data scientists blind to the inner workings of mathematical training. In this tutorial, we will write our own simple linear layers, implement ReLU activation, compute gradient chain rules manually, and train a network using standard gradient descent to categorize synthetic points.',
          date: 'March 11, 2026',
          readTime: '10 min read',
          category: 'Machine Learning'
        }
      ]
    }
  }
};
