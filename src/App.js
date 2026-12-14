import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import { API_BASE } from './config';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './Home';
import About from './About';
import Service from './Service';
import Project from './Project';
import Team from './Team';
import Testimonial from './Testimonial';
import Contact from './Contact';
import Gallery from './Gallery';
import CompanyProfile from './CompanyProfile';
import Letterhead from './Letterhead';
import ClientPortal from './portal/ClientPortal';
import TrackProject from './portal/TrackProject';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import GalleryManagement from './admin/GalleryManagement';

const ROUTE_TITLES = {
  '/': 'Expendables Civil Engineers Ltd — Builders & Civil Engineers in Uganda',
  '/about': 'About Us | Expendables Civil Engineers Ltd',
  '/service': 'Construction & Engineering Services | Expendables Civil Engineers Ltd',
  '/project': 'Our Projects | Expendables Civil Engineers Ltd',
  '/gallery': 'Site Photo Gallery | Expendables Civil Engineers Ltd',
  '/team': 'Our Engineering Team | Expendables Civil Engineers Ltd',
  '/testimonial': 'Client Reviews | Expendables Civil Engineers Ltd',
  '/contact': 'Contact & Book Consultation | Expendables Civil Engineers Ltd',
  '/company-profile': 'Company Profile | Expendables Civil Engineers Ltd',
  '/portal': 'Client Portal | Expendables Civil Engineers Ltd',
  '/track': 'Track Your Project | Expendables Civil Engineers Ltd',
  '/letterhead': 'Document Letterhead | Expendables Civil Engineers Ltd',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      ROUTE_TITLES[pathname] || 'Expendables Civil Engineers Ltd — Builders & Civil Engineers in Uganda';

    if (!pathname.startsWith('/admin')) {
      const device = window.innerWidth < 768 ? 'mobile' : 'desktop';
      let referrer = '';
      try {
        if (document.referrer) {
          referrer = new URL(document.referrer).hostname;
        }
      } catch (e) {
        referrer = '';
      }

      fetch(`${API_BASE}/api/analytics/visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: pathname, device, referrer }),
        keepalive: true,
      }).catch(() => {});
    }
  }, [pathname]);

  return null;
}

function App() {
  return (
    <SiteProvider>
      <Router>
        <RouteEffects />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/project" element={<Project />} />
          <Route path="/team" element={<Team />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/portal" element={<ClientPortal />} />
          <Route path="/track" element={<TrackProject />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/letterhead" element={<Letterhead />} />
          <Route path="/quote" element={<Navigate to="/contact" replace />} />
          <Route path="/get-a-quote" element={<Navigate to="/contact" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/gallery" element={<GalleryManagement />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </Router>
    </SiteProvider>
  );
}

export default App;
