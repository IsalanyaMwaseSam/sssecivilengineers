import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { API_BASE, parseJsonSafe } from '../config';
import { COMPANY_INFO, PROJECTS as DEFAULT_PROJECTS } from '../data/siteData';

export const THEME_PRESETS = [
  {
    id: 'navy-amber',
    name: 'Navy & Builder Amber',
    primaryColor: '#d97706',
    darkColor: '#0b1221',
  },
  {
    id: 'forest-gold',
    name: 'Forest Green & Gold',
    primaryColor: '#ca8a04',
    darkColor: '#0f2419',
  },
  {
    id: 'charcoal-copper',
    name: 'Charcoal & Copper',
    primaryColor: '#c2410c',
    darkColor: '#171717',
  },
  {
    id: 'slate-blue',
    name: 'Deep Slate & Sky',
    primaryColor: '#0284c7',
    darkColor: '#0f172a',
  },
];

const DEFAULT_SETTINGS = {
  companyName: COMPANY_INFO.name,
  shortName: COMPANY_INFO.shortName,
  tagline: COMPANY_INFO.tagline,
  location: COMPANY_INFO.location,
  phoneDisplay: COMPANY_INFO.phoneDisplay,
  phoneHref: COMPANY_INFO.phoneHref,
  whatsappNumber: '256787881296',
  whatsappDisplay: COMPANY_INFO.whatsappDisplay,
  email: 'isalanyamwasesam@gmail.com',
  hours: COMPANY_INFO.hours,
  heroEyebrow: 'Trusted Builders & Civil Engineers in Uganda',
  heroTitle: 'We Build Strong Homes & Commercial Buildings Across Uganda.',
  heroDescription:
    'From house plans and foundations to roofing, plumbing, electrical work, and renovations — our engineers supervise your site honestly and finish on time.',
  aboutHeading: 'Honest Builders You Can Trust With Your Money and Plot',
  aboutBody:
    'Whether you are living in Uganda or building back home from abroad, we keep everything clear. Our engineers guide you on the right materials, give you an honest budget before starting, and share regular site updates until we hand over your keys.',
  themePreset: 'navy-amber',
  primaryColor: '#d97706',
  darkColor: '#0b1221',
};

function hexToRgba(hex, alpha) {
  const clean = (hex || '#d97706').replace('#', '');
  if (clean.length !== 6) return `rgba(217, 119, 6, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function darkenHex(hex, amount = 22) {
  const clean = (hex || '#d97706').replace('#', '');
  if (clean.length !== 6) return '#b45309';
  const r = Math.max(0, parseInt(clean.slice(0, 2), 16) - amount);
  const g = Math.max(0, parseInt(clean.slice(2, 4), 16) - amount);
  const b = Math.max(0, parseInt(clean.slice(4, 6), 16) - amount);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

function lightenHex(hex, amount = 18) {
  const clean = (hex || '#0b1221').replace('#', '');
  if (clean.length !== 6) return '#1a2947';
  const r = Math.min(255, parseInt(clean.slice(0, 2), 16) + amount);
  const g = Math.min(255, parseInt(clean.slice(2, 4), 16) + amount);
  const b = Math.min(255, parseInt(clean.slice(4, 6), 16) + amount);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function applyThemeColors(primaryColor, darkColor) {
  const root = document.documentElement;
  if (primaryColor && /^#[0-9a-fA-F]{6}$/.test(primaryColor)) {
    root.style.setProperty('--ts-amber', primaryColor);
    root.style.setProperty('--ts-amber-bright', lightenHex(primaryColor, 20));
    root.style.setProperty('--ts-amber-hover', darkenHex(primaryColor, 24));
    root.style.setProperty('--ts-amber-soft', hexToRgba(primaryColor, 0.12));
  }
  if (darkColor && /^#[0-9a-fA-F]{6}$/.test(darkColor)) {
    root.style.setProperty('--ts-ink', darkColor);
    root.style.setProperty('--ts-navy', lightenHex(darkColor, 10));
    root.style.setProperty('--ts-navy-soft', lightenHex(darkColor, 24));
  }
}

export function resolveImageUrl(url) {
  if (!url) return '/img/IMG-20240623-WA0157.jpg';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/uploads/')) return `${API_BASE}${url}`;
  return url;
}

const SiteContext = createContext({
  settings: DEFAULT_SETTINGS,
  projects: DEFAULT_PROJECTS,
  whatsappUrl: COMPANY_INFO.whatsappUrl,
  refreshSiteData: () => {},
});

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);

  const refreshSiteData = useCallback(async () => {
    try {
      const [settingsRes, projectsRes] = await Promise.all([
        fetch(`${API_BASE}/api/settings`),
        fetch(`${API_BASE}/api/projects`),
      ]);

      if (settingsRes.ok) {
        const data = await parseJsonSafe(settingsRes);
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      }

      if (projectsRes.ok) {
        const pData = await parseJsonSafe(projectsRes);
        if (Array.isArray(pData) && pData.length > 0) {
          setProjects(pData);
        }
      }
    } catch (err) {
      // Keep clean default fallback data if backend is sleeping or offline
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  useEffect(() => {
    applyThemeColors(settings.primaryColor, settings.darkColor);
  }, [settings.primaryColor, settings.darkColor]);

  const cleanWa = String(settings.whatsappNumber || '256787881296').replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWa}`;

  return (
    <SiteContext.Provider value={{ settings, projects, whatsappUrl, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => useContext(SiteContext);
