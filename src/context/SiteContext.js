import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { API_BASE, parseJsonSafe } from '../config';
import {
  COMPANY_INFO,
  PROJECTS as DEFAULT_PROJECTS,
  TESTIMONIALS as DEFAULT_TESTIMONIALS,
  TEAM_MEMBERS as DEFAULT_TEAM,
} from '../data/siteData';

export const THEME_PRESETS = [
  { id: 'navy-amber', name: 'Navy & Builder Amber', primaryColor: '#d97706', darkColor: '#0b1221' },
  { id: 'forest-gold', name: 'Forest Green & Gold', primaryColor: '#ca8a04', darkColor: '#0f2419' },
  { id: 'charcoal-copper', name: 'Charcoal & Copper', primaryColor: '#c2410c', darkColor: '#171717' },
  { id: 'slate-blue', name: 'Deep Slate & Sky', primaryColor: '#0284c7', darkColor: '#0f172a' },
];

const DEFAULT_HOUSE_PLANS = [
  {
    id: 1,
    title: '3-Bedroom Family Bungalow',
    bedrooms: '3 Bedrooms • 2 Bathrooms',
    plotSize: 'Fits 50 × 100 ft plot',
    estimatedTime: '4 – 6 Months',
    estimatedBudget: 'UGX 110M – 160M',
    image: '/img/IMG-20240623-WA0157.jpg',
    description:
      'Smart, practical single-storey home with spacious sitting room, open kitchen, master ensuite, and front veranda.',
  },
  {
    id: 2,
    title: '4-Bedroom Modern Two-Storey Home',
    bedrooms: '4 Bedrooms • 4 Bathrooms',
    plotSize: 'Fits 50 × 100 ft or 100 × 100 ft',
    estimatedTime: '7 – 10 Months',
    estimatedBudget: 'UGX 240M – 360M',
    image: '/img/IMG-20240623-WA0018.jpg',
    description:
      'Executive double-storey residence with upstairs family lounge, wide balconies, and parking space for 3 cars.',
  },
  {
    id: 3,
    title: '6-Unit Rental / Apartment Block',
    bedrooms: '6 Self-Contained Units (1–2 Bed)',
    plotSize: 'Fits 50 × 100 ft plot',
    estimatedTime: '6 – 9 Months',
    estimatedBudget: 'UGX 220M – 320M',
    image: '/img/IMG-20240623-WA0081.jpg',
    description:
      'Steady rental-income design with separate water/Yaka meters, neat tiled kitchens, and secure perimeter wall.',
  },
  {
    id: 4,
    title: '2-Bedroom Starter / Retirement Home',
    bedrooms: '2 Bedrooms • 2 Bathrooms',
    plotSize: 'Fits 50 × 50 ft or 50 × 100 ft',
    estimatedTime: '3 – 4 Months',
    estimatedBudget: 'UGX 70M – 105M',
    image: '/img/IMG-20240623-WA0248.jpg',
    description:
      'Budget-friendly, strong home built for easy future extension without wasting land or materials.',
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
  housePlans: DEFAULT_HOUSE_PLANS,
  testimonials: DEFAULT_TESTIMONIALS,
  teamMembers: DEFAULT_TEAM,
  whatsappUrl: COMPANY_INFO.whatsappUrl,
  refreshSiteData: () => {},
});

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [housePlans, setHousePlans] = useState(DEFAULT_HOUSE_PLANS);
  const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
  const [teamMembers, setTeamMembers] = useState(DEFAULT_TEAM);

  const refreshSiteData = useCallback(async () => {
    try {
      const [settingsRes, projectsRes, plansRes, reviewsRes, teamRes] = await Promise.all([
        fetch(`${API_BASE}/api/settings`),
        fetch(`${API_BASE}/api/projects`),
        fetch(`${API_BASE}/api/house-plans`),
        fetch(`${API_BASE}/api/testimonials`),
        fetch(`${API_BASE}/api/team`),
      ]);

      if (settingsRes.ok) {
        const data = await parseJsonSafe(settingsRes);
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      }
      if (projectsRes.ok) {
        const pData = await parseJsonSafe(projectsRes);
        if (Array.isArray(pData) && pData.length > 0) setProjects(pData);
      }
      if (plansRes.ok) {
        const hpData = await parseJsonSafe(plansRes);
        if (Array.isArray(hpData) && hpData.length > 0) setHousePlans(hpData);
      }
      if (reviewsRes.ok) {
        const rData = await parseJsonSafe(reviewsRes);
        if (Array.isArray(rData) && rData.length > 0) setTestimonials(rData);
      }
      if (teamRes.ok) {
        const tData = await parseJsonSafe(teamRes);
        if (Array.isArray(tData) && tData.length > 0) setTeamMembers(tData);
      }
    } catch (err) {
      // Fallback defaults stay active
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
    <SiteContext.Provider
      value={{
        settings,
        projects,
        housePlans,
        testimonials,
        teamMembers,
        whatsappUrl,
        refreshSiteData,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => useContext(SiteContext);
