import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AdminLayout from './components/layout/AdminLayout';
import Chatbot from './components/chatbot/Chatbot';
import { PageSkeleton } from './components/shared/LoadingSkeleton';

const Home = lazy(() => import('./pages/Home'));
const Solutions = lazy(() => import('./pages/Solutions'));
const Insights = lazy(() => import('./pages/Insights'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const SolutionDetail = lazy(() => import('./pages/SolutionDetail'));
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminInquiries = lazy(() => import('./pages/admin/Inquiries'));
const AdminSolutions = lazy(() => import('./pages/admin/Solutions'));
const AdminArticles = lazy(() => import('./pages/admin/Articles'));
const AdminCaseStudies = lazy(() => import('./pages/admin/CaseStudies'));
const AdminTestimonials = lazy(() => import('./pages/admin/Testimonials'));
const AdminGallery = lazy(() => import('./pages/admin/Gallery'));
const AdminQuotations = lazy(() => import('./pages/admin/Quotations'));
const AdminFeedbacks = lazy(() => import('./pages/admin/Feedbacks'));
const AdminUsers = lazy(() => import('./pages/admin/Users'));
const Feedback = lazy(() => import('./pages/Feedback'));
const AdminSettings = lazy(() => import('./pages/admin/Settings'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loading() {
  return (
    <div className="min-h-screen pt-20">
      <PageSkeleton />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Chatbot />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <main className="flex-1">
                  <Home />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/solutions"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <Solutions />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/solutions/:slug"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <SolutionDetail />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/insights"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <Insights />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/insights/articles/:slug"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <ArticleDetail />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/insights/case-studies/:slug"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <CaseStudyDetail />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/gallery"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <Gallery />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/testimonials"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <Testimonials />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/feedback"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <Feedback />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <Contact />
                </main>
                <Footer />
              </>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="inquiries" element={<AdminInquiries />} />
            <Route path="quotations" element={<AdminQuotations />} />
            <Route path="feedbacks" element={<AdminFeedbacks />} />
            <Route path="solutions" element={<AdminSolutions />} />
            <Route path="articles" element={<AdminArticles />} />
            <Route path="trainings" element={<AdminSolutions />} />
            <Route path="events" element={<AdminSolutions />} />
            <Route path="industries" element={<AdminSolutions />} />
            <Route path="case-studies" element={<AdminCaseStudies />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="analytics" element={<Dashboard />} />
          </Route>

          <Route
            path="*"
            element={
              <>
                <Navbar />
                <main className="flex-1 pt-20">
                  <NotFound />
                </main>
                <Footer />
              </>
            }
          />
        </Routes>
      </Suspense>
    </div>
  );
}
