import { useState, useEffect } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'

export default function AdminLayout() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024)
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024)
  const { isAuthenticated, user, loading } = useSelector(s => s.auth)
  const isDark = useSelector(s => s.theme?.isDark)

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024
      setIsMobile(mobile)
      if (mobile) {
        setSidebarOpen(false)
      } else {
        setSidebarOpen(true)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Apply dark mode class to <html> so ALL CSS .dark rules apply automatically
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      document.documentElement.setAttribute('data-admin-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.setAttribute('data-admin-theme', 'light')
    }
    // Cleanup: remove dark class when leaving admin
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#090d16', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ position: 'relative', width: '64px', height: '64px' }}>
          <div style={{ position: 'absolute', inset: 0, border: '4px solid #1e293b', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', inset: 0, border: '4px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
        <div style={{ color: '#94a3b8', marginTop: '16px', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>
          Verifying Admin Access...
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div style={{
      display: 'flex', minHeight: '100vh',
      background: isDark ? '#0F172A' : '#F0F4F8',
      fontFamily: "'Inter', sans-serif",
      transition: 'background 0.3s ease',
    }}>
      <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} isMobile={isMobile} isDark={isDark} />

      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 999,
            transition: 'opacity 0.3s ease',
          }}
        />
      )}

      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        marginLeft: isMobile ? '0px' : (sidebarOpen ? '260px' : '72px'),
        transition: 'margin-left 0.3s ease',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
      }}>
        <AdminNavbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} isMobile={isMobile} isDark={isDark} />
        <main style={{
          flex: 1,
          padding: isMobile ? '16px' : '24px',
          overflowY: 'auto',
          background: isDark ? '#0F172A' : '#F0F4F8',
          transition: 'background 0.3s ease',
        }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
