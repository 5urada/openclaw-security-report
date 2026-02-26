import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const categories = [
  {
    title: 'Exec Allowlist',
    count: 46,
    description: 'Bypasses targeting safeBins, system.run shell wrappers, exec approval pipeline, PATH hijacking, and shell env injection.',
    link: '/docs/exec-allowlist/',
    critical: 0,
    high: 10,
  },
  {
    title: 'Gateway & API',
    count: 40,
    description: 'Core gateway server, WebSocket API, authentication, SSRF guards, and configuration management.',
    link: '/docs/gateway-api/',
    critical: 0,
    high: 13,
  },
  {
    title: 'Channel Integration',
    count: 35,
    description: 'Slack, Telegram, MS Teams, Twitch, Matrix, Google Chat, and 10+ other messaging platform integrations.',
    link: '/docs/channel-integration/',
    critical: 1,
    high: 11,
  },
  {
    title: 'File & Process System',
    count: 31,
    description: 'File I/O, media handling, archive extraction (Zip Slip), process management, and system-level interactions.',
    link: '/docs/file-process-system/',
    critical: 0,
    high: 5,
  },
  {
    title: 'Sandbox Isolation',
    count: 17,
    description: 'Docker/container escape, workspace-only boundary violations, noVNC authentication gaps, and sandbox config integrity failures.',
    link: '/docs/sandbox-isolation/',
    critical: 1,
    high: 2,
  },
  {
    title: 'Browser Tooling',
    count: 10,
    description: 'Browser relay, Chrome DevTools Protocol, extension relay, browser control endpoints, and file operations.',
    link: '/docs/browser-tooling/',
    critical: 0,
    high: 7,
  },
  {
    title: 'Plugin & Skill System',
    count: 7,
    description: 'Plugin installation path traversal, hook module loading, skill mirroring, and dev tooling scripts.',
    link: '/docs/plugin-skill-system/',
    critical: 1,
    high: 0,
  },
  {
    title: 'Agent & Prompt Runtime',
    count: 5,
    description: 'Exec approval bypasses, prompt injection vectors, session isolation failures, and command parsing issues.',
    link: '/docs/agent-prompt-runtime/',
    critical: 0,
    high: 2,
  },
];

function StatBar() {
  return (
    <div className="stat-bar">
      <div className="stat-item">
        <div className="stat-number">191</div>
        <div className="stat-label">Total Advisories</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#d32f2f' }}>3</div>
        <div className="stat-label">Critical</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#e65100' }}>50</div>
        <div className="stat-label">High</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#f9a825' }}>102</div>
        <div className="stat-label">Moderate</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#4caf50' }}>17</div>
        <div className="stat-label">Low</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#9e9e9e' }}>19</div>
        <div className="stat-label">Unknown</div>
      </div>
    </div>
  );
}

function CategoryCard({ title, count, description, link, critical, high }) {
  return (
    <Link to={link} className="homepage-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3>{title}</h3>
        <span className="card-count">{count}</span>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'var(--ifm-color-emphasis-700)' }}>{description}</p>
      <div style={{ fontSize: '0.8rem', display: 'flex', gap: '0.75rem' }}>
        {critical > 0 && (
          <span style={{ color: '#d32f2f', fontWeight: 700 }}>{critical} Critical</span>
        )}
        {high > 0 && (
          <span style={{ color: '#e65100', fontWeight: 600 }}>{high} High</span>
        )}
      </div>
    </Link>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            {siteConfig.title}
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--ifm-color-emphasis-700)' }}>
            {siteConfig.tagline}
          </p>
          <p style={{ maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            A comprehensive analysis of <strong>191 security advisories</strong> disclosed
            against the OpenClaw project between January–February 2026, categorized
            across eight vulnerability surface areas.
          </p>
        </div>

        <StatBar />

        <h2 style={{ textAlign: 'center', marginTop: '3rem' }}>Vulnerability Surfaces</h2>

        <div className="homepage-cards">
          {categories.map((cat) => (
            <CategoryCard key={cat.title} {...cat} />
          ))}
        </div>

        <div style={{ textAlign: 'center', margin: '3rem 0' }}>
          <Link
            className="button button--primary button--lg"
            to="/docs/"
            style={{ marginRight: '1rem' }}
          >
            Read the Report
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/statistics"
          >
            View Statistics
          </Link>
        </div>
      </main>
    </Layout>
  );
}
