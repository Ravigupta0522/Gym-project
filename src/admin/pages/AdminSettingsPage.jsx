import { useState, useRef, useEffect } from 'react'
import {
  Building2, CreditCard, MessageSquare, Palette, Receipt,
  Save, Upload, Mail, Phone, MapPin, Globe, Check, User, Camera, Trash2, Shield, Key
} from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { useAdminTheme } from '../utils/adminDark'
import { authAPI, settingsAPI } from '../../services/api'
import { updateAvatar, updateUserSuccess } from '../../store/authSlice'
import { setTheme } from '../../store/themeSlice'
import toast from 'react-hot-toast'

const tabs = [
  { id: 'profile', label: 'My Profile & Security', icon: User },
  { id: 'gym', label: 'Gym Profile & Business', icon: Building2 },
  { id: 'preferences', label: 'System Preferences', icon: Palette },
]

// ── Profile Tab Component ────────────────────────────────────────
function ProfileTab({ authUser, profileForm, setProfileForm, onUpload, dispatch, onSaveProfile, saving, avatarPending, setAvatarPending }) {
  const D = useAdminTheme()
  const [hovering, setHovering] = useState(false)
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size must be under 2MB')
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => {
      setAvatarPending(reader.result)
    }
    reader.readAsDataURL(file)
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleRemove = () => {
    setAvatarPending('')
    toast('Photo will be removed when you save.', { icon: 'ℹ️' })
  }

  const displayAvatar = avatarPending !== null ? avatarPending : (authUser?.avatar || '')
  const initial = authUser?.name?.charAt(0).toUpperCase() || 'A'
  const hasPendingChange = avatarPending !== null

  return (
    <form onSubmit={onSaveProfile}>
      {/* Profile Picture Card */}
      <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', borderRadius: '16px', padding: '32px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}>
        {/* Avatar Circle */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div
            onClick={() => fileRef.current?.click()}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            style={{
              width: '120px', height: '120px', borderRadius: '50%',
              background: displayAvatar ? 'none' : 'linear-gradient(135deg, #10B981, #0EA5E9)',
              border: hasPendingChange ? '4px solid #10B981' : '4px solid rgba(255,255,255,0.15)',
              boxShadow: hasPendingChange ? '0 0 0 3px rgba(16,185,129,0.35), 0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.3)',
              overflow: 'hidden', cursor: 'pointer', position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'transform 0.2s, border 0.2s',
              transform: hovering ? 'scale(1.04)' : 'scale(1)',
            }}
          >
            {displayAvatar ? (
              <img src={displayAvatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span style={{ fontSize: '48px', fontWeight: 800, color: '#fff' }}>{initial}</span>
            )}

            {/* Hover overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0.55)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px',
              opacity: hovering ? 1 : 0,
              transition: 'opacity 0.2s',
              borderRadius: '50%',
            }}>
              <Camera size={22} color="#fff" />
              <span style={{ fontSize: '10px', color: '#fff', fontWeight: 600 }}>Change</span>
            </div>
          </div>

          {/* Online badge */}
          <div style={{ position: 'absolute', bottom: '6px', right: '6px', width: '18px', height: '18px', borderRadius: '50%', background: '#10B981', border: '3px solid #1E293B' }} />
        </div>

        {/* Info + Buttons */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '22px', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
            {authUser?.name || 'Admin'}
          </div>
          <div style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '4px' }}>{authUser?.email}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '20px', padding: '3px 10px', marginBottom: '18px' }}>
            <Shield size={12} color="#10B981" />
            <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {authUser?.role || 'Admin'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                padding: '9px 18px', borderRadius: '10px', border: 'none',
                background: 'linear-gradient(135deg, #10B981, #059669)',
                color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(16,185,129,0.35)',
              }}
            >
              <Upload size={14} /> {avatarPending && avatarPending !== '' ? 'Change Photo' : 'Upload Photo'}
            </button>

            {/* Remove button: show if current avatar OR new image selected */}
            {(displayAvatar) && (
              <button
                type="button"
                onClick={handleRemove}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '9px 16px', borderRadius: '10px',
                  border: '1px solid rgba(239,68,68,0.4)',
                  background: 'rgba(239,68,68,0.1)',
                  color: '#F87171', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                }}
              >
                <Trash2 size={14} /> Remove
              </button>
            )}

            {/* Discard pending changes */}
            {hasPendingChange && (
              <button
                type="button"
                onClick={() => setAvatarPending(null)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '9px 14px', borderRadius: '10px',
                  border: `1px solid ${D.border}`,
                  background: 'transparent',
                  color: D.muted, fontSize: '12px', fontWeight: 600, cursor: 'pointer',
                }}
              >
                ✕ Discard
              </button>
            )}
          </div>

          {/* Pending badge */}
          {hasPendingChange && (
            <div style={{ fontSize: '11.5px', color: '#F59E0B', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
              ⏳ {avatarPending === '' ? 'Photo will be removed' : 'New photo selected'} — click "Save Profile" to apply
            </div>
          )}
          {!hasPendingChange && (
            <div style={{ fontSize: '11.5px', color: '#94A3B8', marginTop: '10px' }}>JPG, PNG, GIF — Max 2MB</div>
          )}
        </div>
      </div>

      {/* Account Details */}
      <Section title="Account Information">
        <div className="admin-grid-1-1" style={{ gap: '12px' }}>
          <Field label="Full Name">
            <Input
              icon={User}
              value={profileForm.name}
              onChange={(e) => setProfileForm(p => ({ ...p, name: e.target.value }))}
              required
            />
          </Field>
          <Field label="Email Address">
            <Input
              icon={Mail}
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm(p => ({ ...p, email: e.target.value }))}
              required
            />
          </Field>
          <Field label="Phone Number">
            <Input
              icon={Phone}
              value={profileForm.phone}
              onChange={(e) => setProfileForm(p => ({ ...p, phone: e.target.value }))}
            />
          </Field>
          <Field label="Account Status" hint="Active admin session">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '42px', padding: '0 12px', background: D.statusBg('#10B981'), border: `1px solid ${D.isDark ? '#065f46' : '#BBF7D0'}`, borderRadius: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }} />
              <span style={{ fontSize: '13.5px', color: D.isDark ? '#34D399' : '#059669', fontWeight: 600 }}>Active</span>
            </div>
          </Field>
        </div>
      </Section>

      {/* Security Details */}
      <Section title="Security & Password">
        <div className="admin-grid-1-1" style={{ gap: '12px' }}>
          <Field label="New Password" hint="Leave blank to keep current password">
            <Input
              icon={Key}
              type="password"
              placeholder="••••••"
              value={profileForm.password}
              onChange={(e) => setProfileForm(p => ({ ...p, password: e.target.value }))}
            />
          </Field>
          <Field label="Confirm New Password">
            <Input
              icon={Key}
              type="password"
              placeholder="••••••"
              value={profileForm.confirmPassword}
              onChange={(e) => setProfileForm(p => ({ ...p, confirmPassword: e.target.value }))}
            />
          </Field>
        </div>
      </Section>

      {/* Submit Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 20px',
            fontSize: '13.5px',
            fontWeight: 600,
            cursor: saving ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 14px rgba(16,185,129,0.35)',
            transition: 'all 0.2s',
            opacity: saving ? 0.7 : 1
          }}
        >
          {saving ? (
            <><div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Saving Profile...</>
          ) : (
            <><Check size={16} /> Save Profile & Security</>
          )}
        </button>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  )
}

// ── Gym & Business Tab Component ─────────────────────────────────
function GymTab({ gymSettings, setGymSettings, onLogoUpload, onSaveSettings, saving }) {
  const D = useAdminTheme()
  const logoInputRef = useRef()
  const initialLetter = gymSettings.gymName?.charAt(0).toUpperCase() || 'G'

  return (
    <div>
      {/* Gym Identity Card */}
      <Section title="Gym Identity">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {/* Logo container */}
          <div
            onClick={() => logoInputRef.current?.click()}
            style={{
              width: '80px', height: '80px', borderRadius: '16px',
              background: gymSettings.logo ? 'none' : 'linear-gradient(135deg,#10B981,#0EA5E9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', overflow: 'hidden', border: `1px solid ${D.border}`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              position: 'relative', flexShrink: 0
            }}
          >
            {gymSettings.logo ? (
              <img src={gymSettings.logo} alt="Gym Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span style={{ fontSize: '28px', fontWeight: 900, color: '#fff' }}>{initialLetter}</span>
            )}
            <div style={{
              position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: 0, transition: 'opacity 0.2s', color: '#fff', fontSize: '10px', fontWeight: 700
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
            onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
            >
              Change
            </div>
          </div>
          <div>
            <input ref={logoInputRef} type="file" accept="image/*" onChange={onLogoUpload} style={{ display: 'none' }} />
            <div style={{ fontSize: '13.5px', fontWeight: 600, color: D.text, marginBottom: '4px' }}>Gym Logo</div>
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', ...D.btn, fontSize: '12.5px', fontWeight: 600, cursor: 'pointer' }}
            >
              <Upload size={13} /> Upload Logo
            </button>
            <div style={{ fontSize: '11px', color: D.muted, marginTop: '4px' }}>PNG or SVG, 200×200px recommended</div>
          </div>
        </div>

        <div className="admin-grid-1-1" style={{ gap: '12px' }}>
          <Field label="Gym Name">
            <Input value={gymSettings.gymName} onChange={e => setGymSettings(p => ({ ...p, gymName: e.target.value }))} />
          </Field>
          <Field label="Tagline">
            <Input value={gymSettings.tagline} onChange={e => setGymSettings(p => ({ ...p, tagline: e.target.value }))} />
          </Field>
        </div>
      </Section>

      {/* Gym Contact */}
      <Section title="Contact Information">
        <div className="admin-grid-1-1" style={{ gap: '12px' }}>
          <Field label="Email">
            <Input icon={Mail} type="email" value={gymSettings.email} onChange={e => setGymSettings(p => ({ ...p, email: e.target.value }))} />
          </Field>
          <Field label="Phone">
            <Input icon={Phone} value={gymSettings.phone} onChange={e => setGymSettings(p => ({ ...p, phone: e.target.value }))} />
          </Field>
          <Field label="Address">
            <Input icon={MapPin} value={gymSettings.address} onChange={e => setGymSettings(p => ({ ...p, address: e.target.value }))} />
          </Field>
          <Field label="Website">
            <Input icon={Globe} value={gymSettings.website} onChange={e => setGymSettings(p => ({ ...p, website: e.target.value }))} />
          </Field>
        </div>
      </Section>

      {/* Invoice & Business */}
      <Section title="Tax & Invoice Details">
        <div className="admin-grid-1-1" style={{ gap: '12px', marginBottom: '16px' }}>
          <Field label="GST Number" hint="15-digit GSTIN">
            <Input value={gymSettings.gstNo} onChange={e => setGymSettings(p => ({ ...p, gstNo: e.target.value }))} placeholder="27AABCU9603R1ZX" />
          </Field>
          <Field label="PAN Number">
            <Input value={gymSettings.pan} onChange={e => setGymSettings(p => ({ ...p, pan: e.target.value }))} placeholder="AABCU9603R" />
          </Field>
          <Field label="GST Rate (%)">
            <Input type="number" value={gymSettings.taxRate} onChange={e => setGymSettings(p => ({ ...p, taxRate: Number(e.target.value) }))} placeholder="18" />
          </Field>
          <Field label="Invoice Prefix">
            <Input value={gymSettings.invoicePrefix} onChange={e => setGymSettings(p => ({ ...p, invoicePrefix: e.target.value }))} placeholder="INV" />
          </Field>
        </div>
        <Toggle
          label="Auto-generate GST Invoice"
          desc="Generate GST invoice for every payment received"
          checked={gymSettings.autoGenerateInvoice}
          onChange={() => setGymSettings(p => ({ ...p, autoGenerateInvoice: !p.autoGenerateInvoice }))}
        />
        <Toggle
          label="Send Invoice via Email"
          desc="Email invoice PDF to member automatically"
          checked={gymSettings.sendInvoiceEmail}
          onChange={() => setGymSettings(p => ({ ...p, sendInvoiceEmail: !p.sendInvoiceEmail }))}
        />
        <Toggle
          label="Enable Late Payment Fee"
          desc="Charge extra fee after grace period"
          checked={gymSettings.lateFee}
          onChange={() => setGymSettings(p => ({ ...p, lateFee: !p.lateFee }))}
        />
      </Section>

      {/* Payment Gateway Integration */}
      <Section title="Payment Integration">
        <div style={{ background: D.statusBg('#10B981'), border: `1px solid ${D.isDark ? '#065f46' : '#BBF7D0'}`, borderRadius: '12px', padding: '12px 16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }} />
          <span style={{ fontSize: '12.5px', color: D.isDark ? '#34D399' : '#059669', fontWeight: 600 }}>Razorpay Integration Configuration</span>
        </div>
        <div className="admin-grid-1-1" style={{ gap: '12px', marginBottom: '16px' }}>
          <Field label="Razorpay Key ID">
            <Input value={gymSettings.rzKey} onChange={e => setGymSettings(p => ({ ...p, rzKey: e.target.value }))} />
          </Field>
          <Field label="Razorpay Key Secret">
            <Input type="password" value={gymSettings.rzSecret} onChange={e => setGymSettings(p => ({ ...p, rzSecret: e.target.value }))} />
          </Field>
        </div>
        <div style={{ marginBottom: '16px' }}>
          <Field label="UPI ID for Direct Transfers">
            <Input value={gymSettings.upiId} onChange={e => setGymSettings(p => ({ ...p, upiId: e.target.value }))} placeholder="gym@upi" />
          </Field>
        </div>
        <Toggle
          label="Accept UPI Payments"
          checked={gymSettings.acceptUpi}
          onChange={() => setGymSettings(p => ({ ...p, acceptUpi: !p.acceptUpi }))}
        />
        <Toggle
          label="Accept Card Payments"
          checked={gymSettings.acceptCard}
          onChange={() => setGymSettings(p => ({ ...p, acceptCard: !p.acceptCard }))}
        />
        <Toggle
          label="Enable Auto-Renew"
          desc="Automatically charge members on membership expiry"
          checked={gymSettings.autoRenew}
          onChange={() => setGymSettings(p => ({ ...p, autoRenew: !p.autoRenew }))}
        />
        <Toggle
          label="Allow Partial Payments"
          desc="Let members pay in installments"
          checked={gymSettings.allowPartial}
          onChange={() => setGymSettings(p => ({ ...p, allowPartial: !p.allowPartial }))}
        />
      </Section>

      {/* Save Settings Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button
          onClick={onSaveSettings}
          disabled={saving}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 20px',
            fontSize: '13.5px',
            fontWeight: 600,
            cursor: saving ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 14px rgba(16,185,129,0.35)',
            transition: 'all 0.2s',
            opacity: saving ? 0.7 : 1
          }}
        >
          {saving ? (
            <><div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Saving Gym Settings...</>
          ) : (
            <><Check size={16} /> Save Gym Configuration</>
          )}
        </button>
      </div>
    </div>
  )
}

// ── Preferences Tab Component ─────────────────────────────────────
function PreferencesTab({ gymSettings, setGymSettings, onThemeChange, onSaveSettings, saving }) {
  const D = useAdminTheme()
  return (
    <div>
      {/* Notifications settings */}
      <Section title="Email Alerts">
        <Toggle
          label="New Registration Email"
          desc="Send welcome email to new members"
          checked={gymSettings.emailNewReg}
          onChange={() => setGymSettings(p => ({ ...p, emailNewReg: !p.emailNewReg }))}
        />
        <Toggle
          label="Payment Confirmation Email"
          desc="Send receipt on successful payment"
          checked={gymSettings.emailPayment}
          onChange={() => setGymSettings(p => ({ ...p, emailPayment: !p.emailPayment }))}
        />
        <Toggle
          label="Membership Expiry Alert (7 days)"
          desc="Remind members before expiry"
          checked={gymSettings.emailExpiry}
          onChange={() => setGymSettings(p => ({ ...p, emailExpiry: !p.emailExpiry }))}
        />
      </Section>

      <Section title="SMS & Messaging">
        <Toggle
          label="Check-In Confirmation SMS"
          checked={gymSettings.smsCheckIn}
          onChange={() => setGymSettings(p => ({ ...p, smsCheckIn: !p.smsCheckIn }))}
        />
        <Toggle
          label="Expiry Reminder SMS"
          checked={gymSettings.smsExpiry}
          onChange={() => setGymSettings(p => ({ ...p, smsExpiry: !p.smsExpiry }))}
        />
        <Toggle
          label="WhatsApp Business Integration"
          desc="Send automated WhatsApp messages"
          checked={gymSettings.whatsapp}
          onChange={() => setGymSettings(p => ({ ...p, whatsapp: !p.whatsapp }))}
        />
        <Toggle
          label="Browser Push Notifications"
          checked={gymSettings.pushNotif}
          onChange={() => setGymSettings(p => ({ ...p, pushNotif: !p.pushNotif }))}
        />
      </Section>

      {/* Theme & Display Options */}
      <Section title="Theme Preferences">
        <div className="admin-grid-1-1" style={{ gap: '12px', marginBottom: '16px' }}>
          {[
            { name: 'Emerald & Sky (Default)', primary: '#10B981', accent: '#0EA5E9', active: !gymSettings.darkMode },
            { name: 'Dark Mode Theme', primary: '#1E293B', accent: '#10B981', active: gymSettings.darkMode },
          ].map(theme => (
            <div
              key={theme.name}
              onClick={() => onThemeChange(theme.name.includes('Dark'))}
              style={{
                border: `2px solid ${theme.active ? '#10B981' : D.border}`,
                borderRadius: '12px', padding: '16px', cursor: 'pointer',
                transition: 'all 0.2s', background: theme.active ? D.statusBg('#10B981') : D.card.background
              }}
            >
              <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: theme.primary }} />
                <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: theme.accent }} />
                <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: D.isDark ? '#0F172A' : '#F1F5F9' }} />
              </div>
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: D.text }}>{theme.name}</div>
              {theme.active && <div style={{ fontSize: '11px', color: D.isDark ? '#34D399' : '#059669', marginTop: '3px', fontWeight: 600 }}>● Active</div>}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Display Preferences">
        <Toggle
          label="Compact Sidebar"
          desc="Show sidebar icons only (collapsed by default)"
          checked={gymSettings.compactSidebar}
          onChange={() => setGymSettings(p => ({ ...p, compactSidebar: !p.compactSidebar }))}
        />
        <Toggle
          label="Animated Transitions"
          desc="Enable smooth page and component animations"
          checked={gymSettings.animatedTransitions}
          onChange={() => setGymSettings(p => ({ ...p, animatedTransitions: !p.animatedTransitions }))}
        />
        <Toggle
          label="Show AI Insights on Dashboard"
          desc="Display AI-powered insights widget"
          checked={gymSettings.showAiInsights}
          onChange={() => setGymSettings(p => ({ ...p, showAiInsights: !p.showAiInsights }))}
        />
        <Toggle
          label="Real-time Dashboard Updates"
          desc="Auto-refresh data every 30 seconds"
          checked={gymSettings.realtimeUpdates}
          onChange={() => setGymSettings(p => ({ ...p, realtimeUpdates: !p.realtimeUpdates }))}
        />
      </Section>

      {/* Save Settings Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button
          onClick={onSaveSettings}
          disabled={saving}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 20px',
            fontSize: '13.5px',
            fontWeight: 600,
            cursor: saving ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 14px rgba(16,185,129,0.35)',
            transition: 'all 0.2s',
            opacity: saving ? 0.7 : 1
          }}
        >
          {saving ? (
            <><div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Saving Preferences...</>
          ) : (
            <><Check size={16} /> Save Preferences</>
          )}
        </button>
      </div>
    </div>
  )
}

// Helper UI Elements
function Section({ title, children }) {
  const D = useAdminTheme()
  return (
    <div style={{ marginBottom: '28px' }}>
      <h3 style={{ fontSize: '13.5px', fontWeight: 700, color: D.text, marginBottom: '14px', paddingBottom: '10px', borderBottom: `1px solid ${D.border}` }}>{title}</h3>
      {children}
    </div>
  )
}

function Field({ label, children, hint }) {
  const D = useAdminTheme()
  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: '11.5px', color: D.muted, marginTop: '4px' }}>{hint}</div>}
    </div>
  )
}

function Input({ icon: Icon, ...props }) {
  const D = useAdminTheme()
  return (
    <div style={{ position: 'relative' }}>
      {Icon && <Icon size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />}
      <input {...props} style={{ width: '100%', height: '42px', ...D.input, padding: Icon ? '0 12px 0 36px' : '0 12px', fontSize: '13.5px', boxSizing: 'border-box', ...props.style }} />
    </div>
  )
}

function Toggle({ label, checked, onChange, desc }) {
  const D = useAdminTheme()
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: D.divider }}>
      <div>
        <div style={{ fontSize: '13.5px', fontWeight: 600, color: D.text }}>{label}</div>
        {desc && <div style={{ fontSize: '12px', color: D.muted, marginTop: '2px' }}>{desc}</div>}
      </div>
      <div onClick={onChange} style={{ width: '44px', height: '24px', borderRadius: '99px', background: checked ? '#10B981' : D.isDark ? '#334155' : '#E2E8F0', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
        <div style={{ position: 'absolute', top: '3px', left: checked ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s' }} />
      </div>
    </div>
  )
}

// ── Main Page Component ──────────────────────────────────────────
export default function AdminSettingsPage() {
  const D = useAdminTheme()
  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)
  const authUser = useSelector(s => s.auth?.user)
  const dispatch = useDispatch()

  const [profileForm, setProfileForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: ''
  })

  // avatarPending: null = no change, '' = remove, 'data:...' = new image
  const [avatarPending, setAvatarPending] = useState(null)

  const [gymSettings, setGymSettings] = useState({
    gymName: 'FitPro Gym',
    tagline: 'Build Your Strongest Self',
    logo: '',
    email: 'info@fitpro.com',
    phone: '+91 98765 43210',
    address: '123 Fitness Street, Mumbai',
    website: 'www.fitpro.com',
    gstNo: '27AABCU9603R1ZX',
    pan: 'AABCU9603R',
    taxRate: 18,
    invoicePrefix: 'INV',
    autoGenerateInvoice: true,
    sendInvoiceEmail: true,
    lateFee: true,
    rzKey: 'rzp_live_XXXXXXXXXXXX',
    rzSecret: '••••••••••••••••',
    upiId: 'fitpro@upi',
    acceptUpi: true,
    acceptCard: true,
    autoRenew: true,
    allowPartial: true,
    emailNewReg: true,
    emailPayment: true,
    emailExpiry: true,
    smsCheckIn: true,
    smsExpiry: true,
    whatsapp: true,
    pushNotif: true,
    compactSidebar: false,
    animatedTransitions: true,
    showAiInsights: true,
    realtimeUpdates: true,
    darkMode: false,
  })

  // Initialize profile form on user change
  useEffect(() => {
    if (authUser) {
      setProfileForm({
        name: authUser.name || '',
        email: authUser.email || '',
        phone: authUser.phone || '',
        password: '',
        confirmPassword: ''
      })
    }
  }, [authUser])

  // Fetch Gym Settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await settingsAPI.get()
        if (response.data.success && response.data.data) {
          setGymSettings(prev => ({
            ...prev,
            ...response.data.data
          }))
          if (response.data.data.darkMode !== undefined) {
            dispatch(setTheme(response.data.data.darkMode))
          }
        }
      } catch (err) {
        console.error('Failed to load settings:', err)
      }
    }
    fetchSettings()
  }, [dispatch])

  const handleThemeChange = (isDark) => {
    setGymSettings(p => ({ ...p, darkMode: isDark }))
    dispatch(setTheme(isDark))
  }

  // Save profile changes
  const handleSaveProfile = async (e) => {
    e?.preventDefault()
    if (profileForm.password && profileForm.password !== profileForm.confirmPassword) {
      toast.error('Passwords do not match!')
      return
    }

    try {
      setSaving(true)
      toast.loading('Saving profile changes...', { id: 'profile-toast' })

      if (avatarPending !== null) {
        if (avatarPending === '') {
          await authAPI.removeProfileImage()
          dispatch(updateAvatar(''))
        } else {
          const res = await authAPI.updateProfileImage(avatarPending)
          if (res.data.success) {
            dispatch(updateAvatar(avatarPending))
          }
        }
        setAvatarPending(null)
      }

      const dataToSave = {
        name: profileForm.name,
        email: profileForm.email,
        phone: profileForm.phone,
      }
      if (profileForm.password) {
        dataToSave.password = profileForm.password
      }

      const response = await authAPI.updateProfile(dataToSave)

      if (response.data.success) {
        dispatch(updateUserSuccess({
          name: response.data.data.name,
          email: response.data.data.email,
          phone: response.data.data.phone || '',
        }))
        setProfileForm(prev => ({ ...prev, password: '', confirmPassword: '' }))
        toast.success('Profile updated successfully!', { id: 'profile-toast' })
      } else {
        toast.error(response.data.message || 'Failed to update profile', { id: 'profile-toast' })
      }
    } catch (err) {
      console.error(err)
      toast.error(err.response?.data?.message || 'Failed to update profile', { id: 'profile-toast' })
    } finally {
      setSaving(false)
    }
  }

  // Save Gym / Preferences settings
  const handleSaveSettings = async () => {
    try {
      setSaving(true)
      toast.loading('Saving settings...', { id: 'settings-toast' })
      const response = await settingsAPI.update(gymSettings)
      if (response.data.success) {
        const saved = response.data.data
        setGymSettings(prev => ({ ...prev, ...saved }))
        if (saved.darkMode !== undefined) {
          dispatch(setTheme(saved.darkMode))
        }
        toast.success('Settings saved successfully! ✓', { id: 'settings-toast' })
      } else {
        toast.error(response.data.message || 'Failed to save settings', { id: 'settings-toast' })
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to save settings', { id: 'settings-toast' })
    } finally {
      setSaving(false)
    }
  }

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Logo file size must be under 2MB')
      return
    }

    const reader = new FileReader()
    reader.onloadend = async () => {
      const base64String = reader.result
      try {
        setGymSettings(prev => ({ ...prev, logo: base64String }))
        toast.loading('Uploading gym logo...', { id: 'logo-toast' })
        const response = await settingsAPI.update({ ...gymSettings, logo: base64String })
        if (response.data.success) {
          toast.success('Gym logo uploaded successfully!', { id: 'logo-toast' })
        } else {
          toast.error(response.data.message || 'Failed to upload logo', { id: 'logo-toast' })
        }
      } catch (err) {
        console.error('Logo upload error:', err)
        toast.error('Failed to upload logo', { id: 'logo-toast' })
      }
    }
    reader.readAsDataURL(file)
  }

  const handleProfileImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size must be under 2MB')
      return
    }

    const reader = new FileReader()
    reader.onloadend = async () => {
      const base64String = reader.result
      try {
        toast.loading('Uploading profile picture...', { id: 'upload-toast' })
        const response = await authAPI.updateProfileImage(base64String)
        if (response.data.success) {
          dispatch(updateAvatar(base64String))
          toast.success('Profile picture updated successfully!', { id: 'upload-toast' })
        } else {
          toast.error(response.data.message || 'Upload failed', { id: 'upload-toast' })
        }
      } catch (err) {
        console.error('Avatar upload error:', err)
        toast.error('Upload failed. Please try again.', { id: 'upload-toast' })
      }
    }
    reader.readAsDataURL(file)
  }

  const handleTopSave = () => {
    if (activeTab === 'profile') {
      handleSaveProfile()
    } else {
      handleSaveSettings()
    }
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Settings</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Configure your personal profile and gym settings</p>
        </div>
        <button
          onClick={handleTopSave}
          disabled={saving}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg,#10B981,#059669)',
            color: '#fff', border: 'none', borderRadius: '10px',
            padding: '10px 20px', fontSize: '13.5px', fontWeight: 600,
            cursor: saving ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 14px rgba(16,185,129,0.35)', transition: 'all 0.2s',
            opacity: saving ? 0.7 : 1
          }}
        >
          {saving ? (
            <><div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Saving...</>
          ) : (
            <><Save size={16} /> Save Changes</>
          )}
        </button>
      </div>

      <div className="admin-grid-settings-layout" style={{ alignItems: 'start' }}>
        {/* Sidebar Tabs */}
        <div className="admin-settings-tabs-container" style={{ border: D.card.border, background: D.card.background, borderRadius: '14px', overflow: 'hidden' }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`settings-tab-btn ${activeTab === t.id ? 'active-tab' : ''}`}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 16px',
                border: 'none', borderLeft: `3px solid ${activeTab === t.id ? '#10B981' : 'transparent'}`,
                background: activeTab === t.id ? D.statusBg('#10B981') : 'transparent',
                color: activeTab === t.id ? (D.isDark ? '#34D399' : '#059669') : D.textSub,
                fontSize: '13.5px', fontWeight: activeTab === t.id ? 700 : 500,
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                borderBottom: D.divider,
              }}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div style={{ background: D.card.background, borderRadius: '14px', padding: '24px', border: D.card.border, boxShadow: D.card.boxShadow }}>
          {activeTab === 'profile' && (
            <ProfileTab
              authUser={authUser}
              profileForm={profileForm}
              setProfileForm={setProfileForm}
              onUpload={handleProfileImageUpload}
              dispatch={dispatch}
              onSaveProfile={handleSaveProfile}
              saving={saving}
              avatarPending={avatarPending}
              setAvatarPending={setAvatarPending}
            />
          )}

          {activeTab === 'gym' && (
            <GymTab
              gymSettings={gymSettings}
              setGymSettings={setGymSettings}
              onLogoUpload={handleLogoUpload}
              onSaveSettings={handleSaveSettings}
              saving={saving}
            />
          )}

          {activeTab === 'preferences' && (
            <PreferencesTab
              gymSettings={gymSettings}
              setGymSettings={setGymSettings}
              onThemeChange={handleThemeChange}
              onSaveSettings={handleSaveSettings}
              saving={saving}
            />
          )}
        </div>
      </div>
    </div>
  )
}
