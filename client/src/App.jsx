import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { hydrateAllFromServer } from './data/apiSync';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ForIndividualsPage from './pages/ForIndividualsPage';
import EducationalInstitutionsPage from './pages/EducationalInstitutionsPage';
import LeadershipPage from './pages/LeadershipPage';
import WorkshopsPage from './pages/WorkshopsPage';
import AdminPage from './pages/AdminPage';
import ResourceCornerPage from './pages/ResourceCornerPage';
import MediaGalleryPage from './pages/MediaGalleryPage';
import TestimonialsPage from './pages/TestimonialsPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

export default function App() {
  const [hydrationTick, setHydrationTick] = useState(0);

  useEffect(() => {
    hydrateAllFromServer().then((updated) => {
      if (updated) setHydrationTick((n) => n + 1);
    });
  }, []);

  return (
    <BrowserRouter>
      <Layout>
        <Routes key={hydrationTick}>
          <Route path="/" element={<HomePage />} />
          <Route path="/for-individuals" element={<ForIndividualsPage />} />
          <Route path="/educational-institutions" element={<EducationalInstitutionsPage />} />
          <Route path="/for-businesses" element={<LeadershipPage />} />
          <Route path="/leadership-programmes" element={<LeadershipPage />} />
          <Route path="/workshops-events" element={<WorkshopsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/resources" element={<ResourceCornerPage />} />
          <Route path="/resource-corner" element={<ResourceCornerPage />} />
          <Route path="/news-gallery" element={<MediaGalleryPage />} />
          <Route path="/in-the-media" element={<MediaGalleryPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/post" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
