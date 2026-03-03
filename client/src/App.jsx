import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import UserLayout from './components/layout/UserLayout';
import Home from './pages/Home';
import Cards from './pages/Cards';
import CardDetail from './pages/CardDetail';
import Compare from './pages/Compare';
import Banks from './pages/Banks';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Blog from './pages/Blog';
import PostDetail from './pages/PostDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AdminCards from './pages/admin/AdminCards';
import AdminBanks from './pages/admin/AdminBanks';
import AdminCategories from './pages/admin/AdminCategories';
import AdminNews from './pages/admin/AdminNews';
import AdminPosts from './pages/admin/AdminPosts';
import AdminAffiliates from './pages/admin/AdminAffiliates';
import AdminAds from './pages/admin/AdminAds';
import AdminSubscribers from './pages/admin/AdminSubscribers';
import AdminContacts from './pages/admin/AdminContacts';
import AdminFaqs from './pages/admin/AdminFaqs';
import AdminTestimonials from './pages/admin/AdminTestimonials';
import AdminClicks from './pages/admin/AdminClicks';
import AdminSettings from './pages/admin/AdminSettings';
import AdminReviews from './pages/admin/AdminReviews';
import AdminRedirects from './pages/admin/AdminRedirects';
import AdminBulkImport from './pages/admin/AdminBulkImport';
import NotFound from './pages/NotFound';
import AdminLeads from './pages/admin/AdminLeads';
import AffiliateRegister from './pages/AffiliateRegister';
import AffiliateDashboard from './pages/AffiliateDashboard';
import AdminInfluencers from './pages/admin/AdminInfluencers';
import InfluencerDashboard from './pages/public/InfluencerDashboard';
import InfluencerRegister from './pages/public/InfluencerRegister';
import AdminGreatCards from './pages/admin/AdminGreatCards';
import DSAManagement from './pages/admin/dsa/DSAManagement';

function AdminGuard({ children }) {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/admin" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="cards" element={<Cards />} />
          <Route path="cards/:id" element={<CardDetail />} />
          <Route path="compare" element={<Compare />} />
          <Route path="banks" element={<Banks />} />
          <Route path="news" element={<News />} />
          <Route path="news/:id" element={<NewsDetail />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<PostDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />


          <Route path="/influencer/register" element={<InfluencerRegister />} />
          <Route path="/affiliate/dashboard/:affiliateId" element={<AffiliateDashboard />} />

          <Route path="/influencer/:id/dashboard" element={<InfluencerDashboard />} />

          <Route path="/affiliate/register" element={<AffiliateRegister />} />

          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin">
          <Route index element={<AdminLogin />} />
          <Route element={<AdminGuard><AdminLayout /></AdminGuard>}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="cards" element={<AdminCards />} />
            <Route path="bulk-import" element={<AdminBulkImport />} />
            <Route path="banks" element={<AdminBanks />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="news" element={<AdminNews />} />
            <Route path="posts" element={<AdminPosts />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="affiliates" element={<AdminAffiliates />} />
            <Route path="clicks" element={<AdminClicks />} />


            <Route path="greatcards" element={<AdminGreatCards />} />

            <Route path="leads" element={<AdminLeads />} />
            <Route path="dsas" element={<DSAManagement />} />
            <Route path="influencers" element={<AdminInfluencers />} />

            <Route path="ads" element={<AdminAds />} />
            <Route path="subscribers" element={<AdminSubscribers />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="redirects" element={<AdminRedirects />} />
            <Route path="faqs" element={<AdminFaqs />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
