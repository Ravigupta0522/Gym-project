import { useState } from 'react'
import { Bell, Search, Menu, User, ChevronDown, X, DollarSign, Dumbbell, FileText, Users, UserCheck } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../../store/authSlice'
import toast from 'react-hot-toast'

const searchResults = {
  members: [
    { name: 'Alex Johnson', sub: 'Elite Plan · Active', to: '/admin/members' },
    { name: 'Sarah Mitchell', sub: 'Premium Plan · Active', to: '/admin/members' },
    { name: 'David Chen', sub: 'Basic Plan · Pending', to: '/admin/members' },
  ],
  trainers: [
    { name: 'Marcus Rivera', sub: 'Strength Training · Active', to: '/admin/trainers' },
    { name: 'Aisha Patel', sub: 'Yoga & Flexibility · Active', to: '/admin/trainers' },
  ],
  classes: [
    { name: 'CrossFit 6PM', sub: '28/30 capacity · Today', to: '/admin/classes' },
    { name: 'Yoga Flow 7AM', sub: '18/20 capacity · Daily', to: '/admin/classes' },
  ],
  payments: [
    { name: 'P1021 — Alex Johnson', sub: '₹8,999 · Paid · Jun 28', to: '/admin/payments' },
    { name: 'P1019 — David Chen', sub: '₹1,999 · Pending · Jun 22', to: '/admin/payments' },
  ],
}

const iconMap = { members: Users, trainers: UserCheck, classes: Dumbbell, payments: DollarSign }
const colorMap = { members: '#10B981', trainers: '#0EA5E9', classes: '#8B5CF6', payments: '#F59E0B' }

export default function AdminNavbar({ sidebarOpen, setSidebarOpen, isMobile, isDark }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const authUser = useSelector(s => s.auth?.user)

  // Dark mode color tokens
  const navBg = isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.85)'
  const navBorder = isDark ? '#1E293B' : '#E2E8F0'
  const btnBg = isDark ? '#1E293B' : '#F1F5F9'
  const btnColor = isDark ? '#94A3B8' : '#64748B'
  const inputBg = isDark ? '#1E293B' : '#F8FAFC'
  const inputBorder = isDark ? '#334155' : '#E2E8F0'
  const inputColor = isDark ? '#E2E8F0' : '#334155'
  const dropdownBg = isDark ? '#1E293B' : '#fff'
  const dropdownBorder = isDark ? '#334155' : '#E2E8F0'
  const dropdownShadow = isDark ? '0 20px 60px rgba(0,0,0,0.5)' : '0 20px 60px rgba(0,0,0,0.12)'
  const textMain = isDark ? '#F1F5F9' : '#0F172A'
  const textSub = isDark ? '#94A3B8' : '#94A3B8'
  const divider = isDark ? '#334155' : '#F1F5F9'
  const hoverBg = isDark ? '#0F172A' : '#F8FAFC'
  const profileBtnBg = isDark ? '#1E293B' : '#F8FAFC'

  const notifications = [
    { id: 1, text: 'New member John Doe registered', time: '2 min ago', dot: '#10B981', category: 'Registration' },
    { id: 2, text: 'Payment received from Sarah K. — ₹8,999', time: '15 min ago', dot: '#0EA5E9', category: 'Payment' },
    { id: 3, text: '2 memberships expire today — action needed', time: '1 hr ago', dot: '#F59E0B', category: 'Expiry' },
    { id: 4, text: 'Trainer Mike requested 2-day leave', time: '2 hr ago', dot: '#8B5CF6', category: 'Leave' },
    { id: 5, text: 'CrossFit 6PM batch is fully booked', time: '3 hr ago', dot: '#EC4899', category: 'Booking' },
    { id: 6, text: 'System backup completed successfully', time: '6 hr ago', dot: '#14B8A6', category: 'System' },
  ]

  // Filter search results
  const filteredResults = {}
  if (searchQuery.trim().length >= 1) {
    const q = searchQuery.toLowerCase()
    Object.entries(searchResults).forEach(([cat, items]) => {
      const matched = items.filter(item => item.name.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q))
      if (matched.length > 0) filteredResults[cat] = matched
    })
  }
  const hasResults = Object.keys(filteredResults).length > 0

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: navBg, backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${navBorder}`, padding: isMobile ? '0 12px' : '0 24px', height: '64px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
      transition: 'background 0.3s ease, border-color 0.3s ease',
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '16px' }}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ background: btnBg, border: 'none', borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: btnColor }}
        >
          <Menu size={18} />
        </button>

        {/* Global Search */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', color: '#94A3B8', zIndex: 1 }} />
            <input
              type="text"
              placeholder={isMobile ? "Search..." : "Search members, trainers, classes..."}
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setSearchOpen(true) }}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
              style={{
                paddingLeft: '36px', paddingRight: searchQuery ? '32px' : '16px',
                height: '38px', borderRadius: '10px', border: `1px solid ${inputBorder}`,
                background: inputBg, color: inputColor, fontSize: '13px', outline: 'none',
                width: isMobile ? '100px' : '280px', fontFamily: "'Inter', sans-serif",
                transition: 'width 0.2s, box-shadow 0.2s',
              }}
              onFocusCapture={e => { e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.1)'; e.target.style.borderColor = '#10B981'; if (isMobile) e.target.style.width = '140px'; }}
              onBlurCapture={e => { e.target.style.boxShadow = 'none'; e.target.style.borderColor = inputBorder; if (isMobile) e.target.style.width = '100px'; }}
            />
            {searchQuery && (
              <button onClick={() => { setSearchQuery(''); setSearchOpen(false) }} style={{ position: 'absolute', right: '8px', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', display: 'flex' }}>
                <X size={14} />
              </button>
            )}
          </div>

          {/* Search Dropdown */}
          {searchOpen && searchQuery.trim() && (
            <div style={{
              position: 'absolute', top: '44px', left: isMobile ? '-40px' : 0, width: isMobile ? 'calc(100vw - 32px)' : '380px',
              background: dropdownBg, border: `1px solid ${dropdownBorder}`, borderRadius: '14px',
              boxShadow: dropdownShadow, zIndex: 300, overflow: 'hidden',
            }}>
              {hasResults ? (
                <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
                  {Object.entries(filteredResults).map(([cat, items]) => {
                    const Icon = iconMap[cat]
                    const color = colorMap[cat]
                    return (
                      <div key={cat}>
                        <div style={{ padding: '10px 14px 6px', fontSize: '10.5px', fontWeight: 700, color: textSub, textTransform: 'uppercase', letterSpacing: '0.6px' }}>{cat}</div>
                        {items.map((item, i) => (
                          <div key={i} style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'background 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.background = hoverBg}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <Icon size={15} color={color} />
                            </div>
                            <div>
                              <div style={{ fontSize: '13px', fontWeight: 600, color: textMain }}>{item.name}</div>
                              <div style={{ fontSize: '11.5px', color: textSub }}>{item.sub}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div style={{ padding: '24px', textAlign: 'center', color: textSub, fontSize: '13px' }}>
                  No results for "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '12px' }}>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false) }}
            style={{ position: 'relative', background: btnBg, border: 'none', borderRadius: '10px', width: '38px', height: '38px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: btnColor }}
          >
            <Bell size={18} />
            <span style={{ position: 'absolute', top: '6px', right: '6px', width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', border: '2px solid #fff' }} />
          </button>

          {notifOpen && (
            <div style={{
              position: 'absolute', top: '46px', right: isMobile ? '-46px' : 0,
              background: dropdownBg, border: `1px solid ${dropdownBorder}`, borderRadius: '16px',
              boxShadow: dropdownShadow, width: isMobile ? 'calc(100vw - 32px)' : '340px', zIndex: 200, overflow: 'hidden',
            }}>
              <div style={{ padding: '14px 16px', borderBottom: `1px solid ${divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', color: textMain }}>
                  Notifications
                  <span style={{ background: '#EF4444', color: '#fff', borderRadius: '20px', padding: '1px 7px', fontSize: '11px', marginLeft: '8px', fontWeight: 700 }}>{notifications.length}</span>
                </div>
                <button style={{ fontSize: '11.5px', color: '#10B981', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Mark all read</button>
              </div>
              <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
                {notifications.map(n => (
                  <div key={n.id} style={{ padding: '12px 16px', borderBottom: `1px solid ${divider}`, display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = hoverBg}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: n.dot, marginTop: '5px', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12.5px', color: isDark ? '#CBD5E1' : '#334155', fontWeight: 500, lineHeight: 1.4 }}>{n.text}</div>
                      <div style={{ fontSize: '11px', color: textSub, marginTop: '2px' }}>{n.time}</div>
                    </div>
                    <span style={{ fontSize: '10px', background: isDark ? '#0F172A' : '#F1F5F9', color: isDark ? '#94A3B8' : '#64748B', padding: '2px 7px', borderRadius: '20px', fontWeight: 600, whiteSpace: 'nowrap' }}>{n.category}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false) }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: profileBtnBg, border: `1px solid ${dropdownBorder}`, borderRadius: '10px', padding: isMobile ? '6px' : '6px 12px', cursor: 'pointer', color: textMain }}
          >
            <div style={{ 
              width: '28px', 
              height: '28px', 
              borderRadius: '50%', 
              background: authUser?.avatar ? 'none' : 'linear-gradient(135deg, #10B981, #0EA5E9)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              {authUser?.avatar ? (
                <img src={authUser.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <User size={14} color="#fff" />
              )}
            </div>
            {!isMobile && (
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: textMain }}>{authUser?.name || 'Admin'}</div>
                <div style={{ fontSize: '11px', color: textSub }}>{authUser?.role === 'admin' ? 'Super Admin' : 'Admin'}</div>
              </div>
            )}
            {!isMobile && <ChevronDown size={14} color={textSub} />}
          </button>

          {profileOpen && (
            <div style={{
              position: 'absolute', top: '50px', right: 0,
              background: dropdownBg, border: `1px solid ${dropdownBorder}`, borderRadius: '12px',
              boxShadow: dropdownShadow, width: '220px', zIndex: 200, overflow: 'hidden',
            }}>
              <div style={{ padding: '12px 16px', borderBottom: `1px solid ${divider}` }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: textMain }}>{authUser?.name || 'FitPro Admin'}</div>
                <div style={{ fontSize: '11.5px', color: textSub }}>{authUser?.email || 'admin@fitpro.com'}</div>
              </div>
              {[
                {
                  label: 'Profile Settings',
                  emoji: '⚙️',
                  desc: 'Gym & account settings',
                  color: '#6366F1',
                  onClick: () => { setProfileOpen(false); navigate('/admin/settings') }
                },
                {
                  label: 'View Live Site',
                  emoji: '🌐',
                  desc: 'Open user-facing website',
                  color: '#10B981',
                  onClick: () => { setProfileOpen(false); window.open('http://localhost:5174', '_blank') }
                },
                {
                  label: 'Analytics',
                  emoji: '📊',
                  desc: 'Revenue & growth stats',
                  color: '#0EA5E9',
                  onClick: () => { setProfileOpen(false); navigate('/admin/analytics') }
                },
                {
                  label: 'Reports',
                  emoji: '📋',
                  desc: 'Generate gym reports',
                  color: '#F59E0B',
                  onClick: () => { setProfileOpen(false); navigate('/admin/reports') }
                },
              ].map(({ label, emoji, desc, color, onClick }) => (
                <div
                  key={label}
                  onClick={onClick}
                  style={{
                    padding: '10px 16px', cursor: 'pointer', transition: 'background 0.15s',
                    display: 'flex', alignItems: 'center', gap: '12px',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = hoverBg}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    background: `${color}15`, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '16px', flexShrink: 0,
                  }}>
                    {emoji}
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: textMain }}>{label}</div>
                    <div style={{ fontSize: '11px', color: textSub }}>{desc}</div>
                  </div>
                </div>
              ))}
              <div
                onClick={() => {
                  setProfileOpen(false)
                  dispatch(logout())
                  navigate('/admin/login')
                }}
                style={{ borderTop: `1px solid ${divider}`, padding: '10px 16px', fontSize: '13px', color: '#EF4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
                onMouseEnter={e => e.currentTarget.style.background = isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <span style={{ fontSize: '15px' }}>🚪</span>
                Sign Out
              </div>
            </div>
          )}

        </div>
      </div>
    </header>
  )
}
