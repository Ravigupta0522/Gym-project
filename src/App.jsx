import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import store from './store'
import { checkAuth } from './store/authSlice'
import { fetchGymData } from './store/gymDataSlice'

// ── 🔧 MODE CONFIG — src/config.js से आता है ─────────────────────
// APP_MODE = 'admin' → Admin Side खुलेगी
// APP_MODE = 'user'  → User  Side खुलेगी
import { APP_MODE } from './config'

// ── User-facing components ──────────────────────────────────────
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import ScrollProgress from './components/ScrollProgress'
import ChatBot from './components/ChatBot'

// ── User-facing pages ───────────────────────────────────────────
import Home from './pages/Home'
import About from './pages/About'
import Membership from './pages/Membership'
import Trainers from './pages/Trainers'
import Classes from './pages/Classes'
import Gallery from './pages/Gallery'
import BMICalculator from './pages/BMICalculator'
import WorkoutPrograms from './pages/WorkoutPrograms'
import DietPlans from './pages/DietPlans'
import SuccessStories from './pages/SuccessStories'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PlanGate from './pages/PlanGate'

// ── Admin Panel — completely isolated module ────────────────────
import AdminLayout from './admin/layouts/AdminLayout'
import AdminDashboardPage from './admin/pages/AdminDashboardPage'
import AdminMembersPage from './admin/pages/AdminMembersPage'
import AdminTrainersPage from './admin/pages/AdminTrainersPage'
import AdminClassesPage from './admin/pages/AdminClassesPage'
import AdminMembershipsPage from './admin/pages/AdminMembershipsPage'
import AdminPaymentsPage from './admin/pages/AdminPaymentsPage'
import AdminGalleryPage from './admin/pages/AdminGalleryPage'
import AdminBlogsPage from './admin/pages/AdminBlogsPage'
import AdminAnalyticsPage from './admin/pages/AdminAnalyticsPage'
import AdminSettingsPage from './admin/pages/AdminSettingsPage'
import AdminAttendancePage from './admin/pages/AdminAttendancePage'
import AdminWorkoutPage from './admin/pages/AdminWorkoutPage'
import AdminDietPage from './admin/pages/AdminDietPage'
import AdminProgressPage from './admin/pages/AdminProgressPage'
import AdminReportsPage from './admin/pages/AdminReportsPage'
import AdminAIPage from './admin/pages/AdminAIPage'
import AdminContactPage from './admin/pages/AdminContactPage'
import AdminLogin from './admin/pages/AdminLogin'

// ── Route Guards ───────────────────────────────────────────────
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useSelector(s => s.auth)
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function PlanProtectedRoute({ children }) {
  const { isAuthenticated, loading, user } = useSelector(s => s.auth)
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/login" replace />
  // Wait until user data is fully loaded from /me endpoint
  // user._id check ensures checkAuth has returned full profile
  if (!user?._id) return null
  // Check if user has an active membership plan
  const hasPlan = user?.userMembership?.planId != null
  if (!hasPlan) return <Navigate to="/choose-plan" replace />
  return children
}

// ── User-facing Website: inner component that uses hooks ────────
// (must be rendered inside the single <Router> below)
function UserSite() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const isDark = useSelector(s => s.theme?.isDark)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  if (loading) return <LoadingScreen />

  const isDashboard = location.pathname === '/dashboard' || location.pathname === '/choose-plan'

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-[#0F172A] text-[#F8FAFC]' : 'bg-white text-gray-900'
      }`}>
      <ScrollProgress />
      {!isDashboard && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/bmi-calculator" element={<BMICalculator />} />
          <Route path="/workout-programs" element={<WorkoutPrograms />} />
          <Route path="/diet-plans" element={<DietPlans />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/choose-plan" element={<ProtectedRoute><PlanGate /></ProtectedRoute>} />
          <Route path="/dashboard" element={<PlanProtectedRoute><Dashboard /></PlanProtectedRoute>} />
        </Routes>
      </AnimatePresence>
      {!isDashboard && <Footer />}
      <ChatBot />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: isDark ? '#1E293B' : '#FFFFFF',
            color: isDark ? '#F1F5F9' : '#111827',
            borderRadius: '12px',
            border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
          },
          success: {
            iconTheme: { primary: '#10B981', secondary: '#fff' }
          }
        }}
      />
    </div>
  )
}

// ── Root App ──────────────────────────────────────────────────────
function AppContent() {
  const dispatch = useDispatch()
  const isDark = useSelector(s => s.theme?.isDark)

  // Dark class document element pe apply karo
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  useEffect(() => {
    dispatch(checkAuth())
    dispatch(fetchGymData())
  }, [dispatch])

  return (
    <Routes>

      {/* ── Admin Login ── */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* ── Admin Panel — completely isolated ── */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="members" element={<AdminMembersPage />} />
        <Route path="trainers" element={<AdminTrainersPage />} />
        <Route path="classes" element={<AdminClassesPage />} />
        <Route path="memberships" element={<AdminMembershipsPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="gallery" element={<AdminGalleryPage />} />
        <Route path="blogs" element={<AdminBlogsPage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="attendance" element={<AdminAttendancePage />} />
        <Route path="workout" element={<AdminWorkoutPage />} />
        <Route path="diet" element={<AdminDietPage />} />
        <Route path="progress" element={<AdminProgressPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="ai" element={<AdminAIPage />} />
        <Route path="contact" element={<AdminContactPage />} />
      </Route>

      {/*
        🔧 src/config.js से control होता है:
        APP_MODE = 'user'  → User  Side खुलेगी
        APP_MODE = 'admin' → Admin Side खुलेगी
      */}
      {APP_MODE === 'user'
        ? <Route path="/*" element={<UserSite />} />
        : <Route path="/*" element={<Navigate to="/admin" replace />} />
      }

    </Routes>
  )
}

// ── Root App ───────────────────────────────────────────────────
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

export default App

