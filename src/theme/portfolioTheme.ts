import {defineTheme} from '@astryxdesign/core/theme';

export const portfolioTheme = defineTheme({
  name: 'bao-storytelling',
  tokens: {
    '--color-accent': ['#0284C7', '#38BDF8'],
    '--color-accent-muted': ['rgba(2, 132, 199, 0.12)', 'rgba(56, 189, 248, 0.16)'],
    '--color-background-body': ['#F6F8FC', '#070B14'],
    '--color-background-surface': ['#FFFFFF', '#0E1525'],
    '--color-background-card': ['rgba(255, 255, 255, 0.84)', 'rgba(15, 23, 42, 0.78)'],
    '--color-background-muted': ['#EBF0F7', '#162036'],
    '--color-text-primary': ['#0B1220', '#F1F5F9'],
    '--color-text-secondary': ['#475569', '#94A3B8'],
    '--color-border': ['rgba(15, 23, 42, 0.10)', 'rgba(148, 163, 184, 0.16)'],
    '--color-border-emphasized': ['rgba(2, 132, 199, 0.34)', 'rgba(56, 189, 248, 0.38)'],
    '--radius-container': '20px',
    '--radius-element': '12px',
    '--radius-inner': '10px',
    '--font-family-heading': "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif",
    '--font-family-body': "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    '--font-family-code': "'IBM Plex Mono', ui-monospace, monospace",
  },
});
