import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'OpenClaw Security Report',
  tagline: 'A Technical Analysis of Vulnerability Surfaces in OpenClaw',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://5urada.github.io',
  baseUrl: '/openclaw-security-report/',

  organizationName: '5urada',
  projectName: 'openclaw-security-report',
  trailingSlash: false,

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          sidebarCollapsible: true,
          sidebarCollapsed: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'OpenClaw Security Report',
      style: 'dark',
      items: [
        {
          to: '/',
          label: 'Home',
          position: 'left',
          activeBaseRegex: '^/$',
        },
        {
          type: 'dropdown',
          label: 'Vulnerability Surfaces',
          position: 'left',
          items: [
            {
              to: '/docs/exec-allowlist/',
              label: 'Exec Allowlist',
            },
            {
              to: '/docs/gateway-api/',
              label: 'Gateway & API',
            },
            {
              to: '/docs/channel-integration/',
              label: 'Channel Integration',
            },
            {
              to: '/docs/file-process-system/',
              label: 'File & Process System',
            },
            {
              to: '/docs/sandbox-isolation/',
              label: 'Sandbox Isolation',
            },
            {
              to: '/docs/browser-tooling/',
              label: 'Browser Tooling',
            },
            {
              to: '/docs/plugin-skill-system/',
              label: 'Plugin & Skill System',
            },
            {
              to: '/docs/agent-prompt-runtime/',
              label: 'Agent & Prompt Runtime',
            },
          ],
        },
        {
          to: '/docs/statistics',
          label: 'Statistics',
          position: 'left',
        },
        {
          to: '/docs/methodology',
          label: 'About',
          position: 'left',
        },
        {
          href: 'https://github.com/5urada/openclaw-security-report',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Report',
          items: [
            {label: 'Overview', to: '/docs/'},
            {label: 'Methodology', to: '/docs/methodology'},
            {label: 'Statistics', to: '/docs/statistics'},
          ],
        },
        {
          title: 'Vulnerability Surfaces',
          items: [
            {label: 'Exec Allowlist', to: '/docs/exec-allowlist/'},
            {label: 'Gateway & API', to: '/docs/gateway-api/'},
            {label: 'Channel Integration', to: '/docs/channel-integration/'},
            {label: 'File & Process System', to: '/docs/file-process-system/'},
          ],
        },
        {
          title: 'More Surfaces',
          items: [
            {label: 'Sandbox Isolation', to: '/docs/sandbox-isolation/'},
            {label: 'Browser Tooling', to: '/docs/browser-tooling/'},
            {label: 'Plugin & Skill System', to: '/docs/plugin-skill-system/'},
            {label: 'Agent & Prompt Runtime', to: '/docs/agent-prompt-runtime/'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} OpenClaw Security Report. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
