import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import InsightsPage from './pages/InsightsPage';
import LeadershipPage from './pages/LeadershipPage';
import PartnersPage from './pages/PartnersPage';
import ServicesPage from './pages/ServicesPage';
import SolutionsPage from './pages/SolutionsPage';
import DocumentationPage from './pages/DocumentationPage';
import TechnicalSupportPage from './pages/TechnicalSupportPage';
import CustomerSupportPage from './pages/CustomerSupportPage';
import BusinessSupportPage from './pages/BusinessSupportPage';
import CompanyOverviewPage from './pages/CompanyOverviewPage';
import ContactUsPage from './pages/ContactUsPage';
import TeamSupportPage from './pages/TeamSupportPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import CookiesPage from './pages/CookiesPage';
import DoNotSellMyInfo from './pages/DoNotSellMyInfo';
import TrustPage from './pages/TrustPage';
import OurServicesPage from './pages/OurServicesPage';
import NewsRoomPage from './pages/NewsPageRoom';
// import TeamSupportPage from './pages/TeamSupportPage';


const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

const App: React.FC = () => {
  const location = useLocation();

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
          <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
          <Route path="/solutions" element={<PageWrapper><SolutionsPage /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
          <Route path="/leadership" element={<PageWrapper><LeadershipPage /></PageWrapper>} />
          <Route path="/careers" element={<PageWrapper><CareersPage /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
          <Route path="/insights" element={<PageWrapper><InsightsPage /></PageWrapper>} />
          <Route path="/case-studies" element={<PageWrapper><CaseStudiesPage /></PageWrapper>} />
          <Route path="/partners" element={<PageWrapper><PartnersPage /></PageWrapper>} />
          <Route path="/documentation" element={<PageWrapper><DocumentationPage /></PageWrapper>} />
          <Route path="/technical-support" element={<PageWrapper><TechnicalSupportPage /></PageWrapper>} />
          <Route path="/customer-support" element={<PageWrapper><CustomerSupportPage /></PageWrapper>} />
          <Route path="/business-support" element={<PageWrapper><BusinessSupportPage /></PageWrapper>} />
          <Route path="/company-overview" element={<PageWrapper><CompanyOverviewPage /></PageWrapper>} />
          <Route path="/contact-us" element={<PageWrapper><ContactUsPage /></PageWrapper>} />
          <Route path="/team-support" element={<PageWrapper><TeamSupportPage /></PageWrapper>} />
          <Route path="/terms-of-service" element={<PageWrapper><TermsOfServicePage /></PageWrapper>} />
          <Route path="/privacy-policy" element={<PageWrapper><PrivacyPolicyPage /></PageWrapper>} />
          <Route path="/cookies" element={<PageWrapper><CookiesPage /></PageWrapper>} />
          <Route path="/do-not-sell-my-info" element={<PageWrapper><DoNotSellMyInfo /></PageWrapper>} />
          <Route path="/trust" element={<PageWrapper><TrustPage /></PageWrapper>} />
          <Route path="/our-services" element={<PageWrapper><OurServicesPage /></PageWrapper>} />
          <Route path="/news-room" element={<PageWrapper><NewsRoomPage /></PageWrapper>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </MainLayout>
  );
};

export default App;
