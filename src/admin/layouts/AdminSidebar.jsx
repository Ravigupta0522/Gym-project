import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/authSlice'
import {
  LayoutDashboard, Users, UserCheck, Dumbbell, CreditCard,
  DollarSign, Image, BookOpen, BarChart2, Settings, LogOut,
  ChevronLeft, ChevronRight, Zap, ClipboardList, Apple,
  TrendingUp, FileText, Sparkles, Activity, MessageSquare
} from 'lucide-react'

const activeBg = 'linear-gradient(135deg, #10B981 0%, #0D9488 100%)'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
    ]
  },
  {
    label: 'Management',
    items: [
      { to: '/admin/members', label: 'Members', icon: Users },
      { to: '/admin/trainers', label: 'Trainers', icon: UserCheck },
      { to: '/admin/classes', label: 'Classes', icon: Dumbbell },
      { to: '/admin/memberships', label: 'Membership Plans', icon: CreditCard },
      { to: '/admin/payments', label: 'Payments', icon: DollarSign },
      { to: '/admin/contact', label: 'Contact Inquiries', icon: MessageSquare },
    ]
  },
  {
    label: 'Health & Fitness',
    items: [
      { to: '/admin/attendance', label: 'Attendance', icon: ClipboardList },
      { to: '/admin/workout', label: 'Workout Plans', icon: Activity },
      { to: '/admin/diet', label: 'Diet Plans', icon: Apple },
      { to: '/admin/progress', label: 'Progress', icon: TrendingUp },
    ]
  },
  {
    label: 'Content',
    items: [
      { to: '/admin/gallery', label: 'Gallery', icon: Image },
      { to: '/admin/blogs', label: 'Blogs', icon: BookOpen },
    ]
  },
  {
    label: 'Intelligence',
    items: [
      { to: '/admin/reports', label: 'Reports', icon: FileText },
      { to: '/admin/ai', label: 'AI Assistant', icon: Sparkles },
    ]
  },
]

const bottomItems = [
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminSidebar({ open, setOpen, isMobile, isDark }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const sidebarBg = isDark ? '#1E293B' : '#FFFFFF'
  const borderColor = isDark ? '#334155' : '#E2E8F0'
  const textMuted = isDark ? '#94A3B8' : '#475569'
  const groupLabelColor = isDark ? '#475569' : '#CBD5E1'
  const dividerColor = isDark ? '#334155' : '#F1F5F9'
  const toggleBtnBg = isDark ? '#0F172A' : '#F1F5F9'
  const toggleBtnColor = isDark ? '#94A3B8' : '#64748B'
  const brandTitle = isDark ? '#F1F5F9' : '#0F172A'
  const brandSub = isDark ? '#94A3B8' : '#64748B'

  return (
    <aside style={{
      position: 'fixed',
      top: 0,
      left: isMobile ? (open ? 0 : '-260px') : 0,
      height: '100vh',
      width: isMobile ? '260px' : (open ? '260px' : '72px'),
      background: sidebarBg,
      borderRight: `1px solid ${borderColor}`,
      boxShadow: isDark ? '4px 0 24px rgba(0,0,0,0.4)' : '4px 0 24px rgba(0,0,0,0.08)',
      transition: 'width 0.3s ease, left 0.3s ease, background 0.3s ease',
      zIndex: 1001,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: open ? '24px 20px 20px' : '24px 16px 20px',
        borderBottom: `1px solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        minHeight: '72px',
        justifyContent: open ? 'space-between' : 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #10B981 0%, #0EA5E9 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Zap size={20} color="#fff" fill="#fff" />
          </div>
          {open && (
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: brandTitle, lineHeight: 1.2 }}>FitPro</div>
              <div style={{ fontSize: '11px', color: brandSub, fontWeight: 500 }}>Admin Panel</div>
            </div>
          )}
        </div>
        {open && (
          <button
            onClick={() => setOpen(false)}
            style={{
              background: toggleBtnBg,
              border: 'none',
              borderRadius: '8px',
              width: '30px',
              height: '30px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: toggleBtnColor,
            }}
          >
            <ChevronLeft size={16} />
          </button>
        )}
        {!isMobile && !open && (
          <button
            onClick={() => setOpen(true)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: toggleBtnColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              right: '8px',
              top: '36px',
            }}
          >
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: `${borderColor} transparent` }}>
        {navGroups.map((group) => (
          <div key={group.label} style={{ marginBottom: '4px' }}>
            {open && (
              <div style={{ fontSize: '10px', fontWeight: 700, color: groupLabelColor, textTransform: 'uppercase', letterSpacing: '0.8px', padding: '10px 12px 4px' }}>
                {group.label}
              </div>
            )}
            {!open && group !== navGroups[0] && (
              <div style={{ height: '1px', background: dividerColor, margin: '8px 4px' }} />
            )}
            {group.items.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => isMobile && setOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: open ? '9px 12px' : '10px',
                  borderRadius: '10px',
                  marginBottom: '2px',
                  textDecoration: 'none',
                  color: isActive ? '#fff' : textMuted,
                  background: isActive ? activeBg : 'transparent',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '13.5px',
                  transition: 'all 0.2s ease',
                  justifyContent: open ? 'flex-start' : 'center',
                  boxShadow: isActive ? '0 4px 12px rgba(16,185,129,0.25)' : 'none',
                  position: 'relative',
                })}
                title={!open ? label : undefined}
                onMouseEnter={e => {
                  if (!e.currentTarget.classList.contains('active')) {
                    e.currentTarget.style.background = isDark ? 'rgba(16,185,129,0.12)' : 'rgba(16,185,129,0.08)'
                    e.currentTarget.style.color = '#10B981'
                  }
                }}
                onMouseLeave={e => {
                  const isActive = e.currentTarget.getAttribute('aria-current') === 'page'
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.color = textMuted
                  }
                }}
              >
                {({ isActive }) => (
                  <>
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} style={{ flexShrink: 0 }} />
                    {open && <span style={{ whiteSpace: 'nowrap' }}>{label}</span>}
                    {open && label === 'AI Assistant' && (
                      <span style={{ marginLeft: 'auto', fontSize: '10px', background: 'linear-gradient(135deg, #10B981, #0EA5E9)', color: '#fff', padding: '2px 6px', borderRadius: '6px', fontWeight: 700 }}>NEW</span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}

        {/* Bottom items (Settings) */}
        <div style={{ marginTop: '8px', borderTop: `1px solid ${dividerColor}`, paddingTop: '8px' }}>
          {open && (
            <div style={{ fontSize: '10px', fontWeight: 700, color: groupLabelColor, textTransform: 'uppercase', letterSpacing: '0.8px', padding: '4px 12px 4px' }}>
              System
            </div>
          )}
          {bottomItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => isMobile && setOpen(false)}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: open ? '9px 12px' : '10px',
                borderRadius: '10px',
                marginBottom: '2px',
                textDecoration: 'none',
                color: isActive ? '#fff' : textMuted,
                background: isActive ? activeBg : 'transparent',
                fontWeight: isActive ? 600 : 500,
                fontSize: '13.5px',
                transition: 'all 0.2s ease',
                justifyContent: open ? 'flex-start' : 'center',
                boxShadow: isActive ? '0 4px 12px rgba(16,185,129,0.25)' : 'none',
              })}
              title={!open ? label : undefined}
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} style={{ flexShrink: 0 }} />
                  {open && <span style={{ whiteSpace: 'nowrap' }}>{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 10px', borderTop: `1px solid ${dividerColor}` }}>
        <button
          onClick={() => {
            if (isMobile) setOpen(false);
            dispatch(logout());
            navigate('/admin/login');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: open ? '10px 12px' : '10px',
            borderRadius: '10px',
            width: '100%',
            background: 'transparent',
            border: 'none',
            color: '#EF4444',
            fontWeight: 500,
            fontSize: '13.5px',
            cursor: 'pointer',
            transition: 'background 0.2s',
            justifyContent: open ? 'flex-start' : 'center',
          }}
          title={!open ? 'Logout' : undefined}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.07)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <LogOut size={18} style={{ flexShrink: 0 }} />
          {open && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
