import React from 'react';

const severityConfig = {
  Critical: { color: '#fff', bg: '#d32f2f', label: 'CRITICAL' },
  High: { color: '#fff', bg: '#e65100', label: 'HIGH' },
  Moderate: { color: '#000', bg: '#f9a825', label: 'MODERATE' },
  Low: { color: '#fff', bg: '#4caf50', label: 'LOW' },
};

export default function SeverityBadge({ severity }) {
  const config = severityConfig[severity] || { color: '#fff', bg: '#9e9e9e', label: severity?.toUpperCase() || 'UNKNOWN' };

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '4px',
        fontSize: '0.85rem',
        fontWeight: 700,
        letterSpacing: '0.05em',
        color: config.color,
        backgroundColor: config.bg,
        marginBottom: '1rem',
      }}
    >
      {config.label}
    </span>
  );
}
