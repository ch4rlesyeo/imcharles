import { IDevelopmentCategory } from '@/types/data/tech-stack/tools';

export const developmentCategories: IDevelopmentCategory[] = [
  {
    name: 'Core Technologies',
    tools: [
      {
        name: 'React',
        description:
          'A JavaScript library for building user interfaces with components'
      },
      {
        name: 'React Native',
        description: 'Build native mobile apps using React and JavaScript'
      },
      {
        name: 'React Native Web',
        description: 'Run React Native components and APIs on the web'
      },
      {
        name: 'Next.js',
        description: 'Full-stack React framework with server-side rendering'
      },
      {
        name: 'Expo',
        description:
          'Platform for universal React applications on mobile and web'
      }
    ]
  },
  {
    name: 'State Management & Data Handling',
    tools: [
      {
        name: 'Zustand',
        description: 'Small, fast and scalable state management solution'
      },
      {
        name: 'Redux',
        description: 'Predictable state container for JavaScript apps'
      },
      {
        name: 'React Hook Form',
        description: 'Performant, flexible forms with easy validation'
      },
      {
        name: 'Firebase',
        description:
          "Google's platform for building web and mobile applications"
      },
      {
        name: 'Socket.io',
        description: 'Real-time bidirectional event-based communication'
      },
      {
        name: 'Axios',
        description: 'Promise-based HTTP client for browser and Node.js'
      },
      {
        name: 'Apollo GraphQL',
        description: 'Comprehensive GraphQL platform for building data graphs'
      }
    ]
  },
  {
    name: 'Performance',
    tools: [
      {
        name: 'React Virtualized',
        description: 'Efficiently render large lists and tabular data'
      },
      {
        name: 'React Window',
        description: 'React components for efficiently rendering large lists'
      }
    ]
  },
  {
    name: 'Development Tools',
    tools: [
      {
        name: 'TypeScript',
        description: 'JavaScript with syntax for types and better tooling'
      },
      {
        name: 'ESLint',
        description: 'Find and fix problems in your JavaScript code'
      },
      {
        name: 'Prettier',
        description: 'Opinionated code formatter for consistent style'
      },
      {
        name: 'Husky',
        description: 'Git hooks made easy for better commit workflows'
      },
      {
        name: 'lint-staged',
        description: 'Run linters on git staged files to ensure code quality'
      },
      {
        name: 'Yup',
        description:
          'JavaScript schema builder for value parsing and validation'
      }
    ]
  },
  {
    name: 'Styling',
    tools: [
      {
        name: 'Tailwind CSS',
        description: 'Utility-first CSS framework for rapid UI development'
      },
      {
        name: 'Styled Components',
        description: 'CSS-in-JS library for styling React components'
      },
      {
        name: 'shadcn/ui',
        description:
          'Beautifully designed components built with Radix UI and Tailwind CSS'
      },
      {
        name: 'Mantine',
        description:
          'Full-featured React components library with native dark theme support'
      }
    ]
  },
  {
    name: 'Navigation',
    tools: [
      {
        name: 'React Router',
        description: 'Declarative routing for React web applications'
      },
      {
        name: 'React Navigation',
        description: 'Routing and navigation for React Native apps'
      },
      {
        name: 'React Navigation Native',
        description: 'Native stack navigator for React Navigation'
      }
    ]
  },
  {
    name: 'Build Tools',
    tools: [
      {
        name: 'Webpack',
        description: 'Static module bundler for modern JavaScript applications'
      },
      {
        name: 'Turbopack',
        description:
          'Incremental bundler optimized for JavaScript and TypeScript'
      }
    ]
  },
  {
    name: 'CI/CD',
    tools: [
      {
        name: 'Jenkins',
        description:
          'Open source automation server for building, testing, and deploying code'
      },
      {
        name: 'GitLab CI/CD',
        description:
          'Built-in continuous integration and deployment platform for GitLab'
      }
    ]
  }
];
