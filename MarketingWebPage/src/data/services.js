// Single source of truth for the services.
// Category + service NAMES are copied verbatim from the supplied services screenshot.
// `summary` and `points` are DRAFT marketing copy — review and edit before launch.
// `icon` selects the cropped icon tile (see .svc-ic--* in index.css).

export const SERVICES = [
  {
    id: 'software',
    icon: 'sw',
    title: 'Software Development Services',
    items: [
      {
        slug: 'custom-software-development',
        name: 'Custom Software Development',
        summary:
          'Software built around the way your business actually works — from internal tools to customer-facing platforms.',
        points: [
          'Requirements workshops that turn ideas into a clear scope',
          'Scalable architecture designed for growth',
          'Clean, documented code that you fully own',
          'Integration with your existing systems and third-party APIs',
        ],
      },
      {
        slug: 'hire-dedicated-developers',
        name: 'Hire Dedicated Developer/Teams',
        summary:
          'Add experienced developers or a complete team to your project, working as a true extension of your own.',
        points: [
          'Developers matched to your technology stack',
          'Flexible team size — scale up or down as needed',
          'Direct communication and your own project rhythm',
          'Transparent reporting on progress',
        ],
      },
    ],
  },
  {
    id: 'technology',
    icon: 'te',
    title: 'Technology Services',
    items: [
      {
        slug: 'ui-ux-design',
        name: 'UI/UX Design Services',
        summary:
          'Interfaces that are clear to use and consistent with your brand — designed before a line of code is written.',
        points: [
          'User research and journey mapping',
          'Wireframes and interactive prototypes',
          'Design systems for a consistent look and feel',
          'Usability testing before development starts',
        ],
      },
      {
        slug: 'java-development',
        name: 'Java Development Services',
        summary: 'Robust, secure Java back ends and enterprise applications built to run reliably at scale.',
        points: [
          'Spring-based services and REST APIs',
          'Microservice and monolith architectures',
          'Performance tuning and security hardening',
          'Database design and integration',
        ],
      },
      {
        slug: 'nodejs-development',
        name: 'Node.Js Development Services',
        summary: 'Fast, scalable back ends and real-time applications built on Node.js.',
        points: [
          'REST and GraphQL APIs',
          'Real-time features with WebSockets',
          'Serverless and cloud-native deployments',
          'Integration with databases and third-party services',
        ],
      },
      {
        slug: 'python-development',
        name: 'Python Development Services',
        summary: 'Python for web back ends, automation, data processing and AI-driven features.',
        points: [
          'Django and FastAPI applications',
          'Automation and data pipelines',
          'APIs and system integrations',
          'A solid foundation for analytics and AI features',
        ],
      },
      {
        slug: 'dotnet-development',
        name: '.NET Development Services',
        summary: 'Enterprise-grade applications on the Microsoft stack, from web apps to APIs.',
        points: [
          'ASP.NET Core web apps and APIs',
          'Modernisation of legacy .NET systems',
          'Cloud and on-premise deployments',
          'Secure, maintainable architecture',
        ],
      },
      {
        slug: 'php-development',
        name: 'PHP Development Services',
        summary: 'Dependable PHP web applications and e-commerce, from new builds to upgrades.',
        points: [
          'Laravel and custom PHP applications',
          'CMS and e-commerce development',
          'Upgrades and migration of older PHP code',
          'Performance and security improvements',
        ],
      },
      {
        slug: 'reactjs-development',
        name: 'ReactJS Development Services',
        summary: 'Responsive, fast front ends and web apps built with React.',
        points: [
          'Component-based, reusable user interfaces',
          'Single-page and server-rendered applications',
          'State management and API integration',
          'Accessibility and performance built in',
        ],
      },
      {
        slug: 'angular-development',
        name: 'Angular Development Services',
        summary: 'Structured, maintainable front ends for large and complex web applications.',
        points: [
          'Enterprise dashboards and portals',
          'TypeScript-first, testable codebases',
          'Upgrades and migrations from older Angular versions',
          'Reusable component libraries',
        ],
      },
      {
        slug: 'ai-genai-development',
        name: 'AI/GenAI Development Services',
        summary:
          'Practical AI features — from chat assistants to document intelligence — built into your products and workflows.',
        points: [
          'Generative AI assistants and chatbots',
          'Integration with large language model APIs',
          'Search and answers over your own documents and data',
          'Guardrails and evaluation for responsible use',
        ],
      },
    ],
  },
  {
    id: 'mobile',
    icon: 'mo',
    title: 'Mobile Development Services',
    items: [
      {
        slug: 'ios-development',
        name: 'iOS Development Services',
        summary: 'Native iPhone and iPad apps, designed and built for the App Store.',
        points: [
          'Swift-based native development',
          'Interfaces that follow Apple design guidelines',
          'App Store submission and release support',
          'Ongoing updates for new iOS versions',
        ],
      },
      {
        slug: 'android-development',
        name: 'Android Development Services',
        summary: 'Native Android apps that run well across a wide range of devices.',
        points: [
          'Kotlin-based native development',
          'Material Design interfaces',
          'Google Play publishing and release support',
          'Testing across devices and OS versions',
        ],
      },
      {
        slug: 'react-native-development',
        name: 'React Native Development Services',
        summary: 'One codebase for iOS and Android, with a native feel.',
        points: [
          'Shared code across both platforms',
          'Access to native device features',
          'Faster delivery than building twice',
          'Over-the-air update options',
        ],
      },
      {
        slug: 'flutter-development',
        name: 'Flutter Development Services',
        summary: 'Polished cross-platform apps from a single Flutter codebase.',
        points: [
          'iOS, Android and web from one codebase',
          'Custom, smooth UI and animation',
          'Fast iteration with hot reload',
          'Near-native performance',
        ],
      },
    ],
  },
  {
    id: 'testing',
    icon: 'qa',
    title: 'Software Testing & DevOps Services',
    items: [
      {
        slug: 'manual-qa',
        name: 'Manual QA Services',
        summary: 'Hands-on testing that finds problems before your customers do.',
        points: [
          'Test planning and test-case design',
          'Functional, regression and exploratory testing',
          'Clear bug reports with steps to reproduce',
          'Cross-browser and cross-device checks',
        ],
      },
      {
        slug: 'automation-qa',
        name: 'Automation QA Services',
        summary: 'Automated test suites that keep every release safe and fast.',
        points: [
          'UI, API and regression test automation',
          'CI/CD pipeline integration',
          'Reusable, maintainable test frameworks',
          'Faster release cycles with fewer regressions',
        ],
      },
    ],
  },
]

// Shared "how we work" steps shown on every service page (draft copy).
export const PROCESS = [
  { title: 'Discover', text: 'We learn your goals, users and constraints.' },
  { title: 'Plan', text: 'We agree on scope, timeline and an estimate.' },
  { title: 'Build', text: 'Iterative development with regular demos.' },
  { title: 'Launch & support', text: 'We release, monitor and keep improving.' },
]

// Hand-picked subset shown on the home page (one or more per category).
// Everything else sits behind the "Explore more services" button.
export const FEATURED = [
  'custom-software-development',
  'hire-dedicated-developers',
  'ai-genai-development',
  'reactjs-development',
  'ios-development',
  'automation-qa',
]

// Flat list: { category, ...service }
export const ALL_SERVICES = SERVICES.flatMap((category) => category.items.map((item) => ({ category, ...item })))

export const getService = (slug) => ALL_SERVICES.find((s) => s.slug === slug)
