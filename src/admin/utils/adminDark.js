/**
 * Admin Dark Mode Style Utilities
 * 
 * Usage in any admin page:
 *   import { useAdminTheme, dk } from '../utils/adminDark'
 *   const D = useAdminTheme()
 *   
 *   Then use: D.card, D.text, D.muted, D.border, D.input, etc.
 */

import { useSelector } from 'react-redux'

/** Hook — returns all dark-mode style tokens as a plain object */
export function useAdminTheme() {
  const isDark = useSelector(s => s.theme?.isDark)
  return dk(isDark)
}

/** Pure function version (pass isDark directly) */
export function dk(isDark) {
  return {
    isDark,

    // ── Page / Layout ─────────────────────────────────────────
    pageBg: isDark ? '#0F172A' : '#F0F4F8',

    // ── Card / Panel ──────────────────────────────────────────
    card: {
      background: isDark ? '#1E293B' : '#ffffff',
      border: isDark ? '1px solid rgba(16,185,129,0.18)' : '1px solid #F1F5F9',
      borderRadius: '16px',
      boxShadow: isDark
        ? '0 0 0 1px rgba(16,185,129,0.1), 0 8px 32px rgba(0,0,0,0.4)'
        : '0 1px 3px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.05)',
      transition: 'background 0.3s ease, box-shadow 0.3s ease',
    },

    // card without shadow (flat)
    cardFlat: {
      background: isDark ? '#1E293B' : '#ffffff',
      border: isDark ? '1px solid #334155' : '1px solid #F1F5F9',
      borderRadius: '14px',
      transition: 'background 0.3s ease',
    },

    // inner row / sub-card inside a card
    row: {
      background: isDark ? 'rgba(15,23,42,0.6)' : '#F8FAFC',
      borderRadius: '10px',
    },

    rowHover: isDark ? 'rgba(16,185,129,0.08)' : '#F0FDF4',

    // ── Text ──────────────────────────────────────────────────
    text: isDark ? '#F1F5F9' : '#0F172A',
    textSub: isDark ? '#CBD5E1' : '#334155',
    muted: isDark ? '#94A3B8' : '#64748B',
    faint: isDark ? '#475569' : '#94A3B8',

    // ── Borders / Dividers ────────────────────────────────────
    border: isDark ? '#334155' : '#F1F5F9',
    borderMd: isDark ? '#334155' : '#E2E8F0',
    divider: isDark ? '1px solid #334155' : '1px solid #F1F5F9',

    // ── Inputs ────────────────────────────────────────────────
    input: {
      background: isDark ? '#0F172A' : '#F8FAFC',
      border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
      color: isDark ? '#E2E8F0' : '#334155',
      borderRadius: '10px',
      outline: 'none',
      fontFamily: "'Inter', sans-serif",
    },

    inputFocusShadow: '0 0 0 3px rgba(16,185,129,0.15)',

    // ── Table ─────────────────────────────────────────────────
    tableHeader: {
      fontSize: '11px', fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '0.5px', paddingBottom: '10px',
      color: isDark ? '#64748B' : '#94A3B8',
      background: isDark ? '#0F172A' : 'transparent',
    },
    tableRow: {
      borderTop: isDark ? '1px solid #334155' : '1px solid #F8FAFC',
    },
    tableCell: isDark ? '#CBD5E1' : '#334155',
    tableCellMuted: isDark ? '#94A3B8' : '#64748B',

    // ── Buttons ───────────────────────────────────────────────
    btn: {
      background: isDark ? '#1E293B' : '#F1F5F9',
      border: isDark ? '1px solid #334155' : '1px solid #E2E8F0',
      color: isDark ? '#94A3B8' : '#64748B',
    },

    // ── Dropdown / Modal ──────────────────────────────────────
    dropdown: {
      background: isDark ? '#1E293B' : '#fff',
      border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
      borderRadius: '12px',
      boxShadow: isDark
        ? '0 20px 60px rgba(0,0,0,0.5)'
        : '0 8px 24px rgba(0,0,0,0.12)',
    },

    // ── Modal overlay ─────────────────────────────────────────
    overlay: 'rgba(0,0,0,0.6)',

    // ── Status badge helpers (bg stays colored but slightly muted in dark) ──
    statusBg: (color) => isDark ? `${color}18` : `${color}15`,

    // ── Section header bg (table head, settings tabs) ─────────
    sectionBg: isDark ? '#0F172A' : '#F8FAFC',

    // ── Quick Action button bg ────────────────────────────────
    quickActionBg: (hexColor) => isDark ? `${hexColor}20` : `${hexColor}12`,

    // ── Scrollbar hint ────────────────────────────────────────
    scrollbar: {
      scrollbarWidth: 'thin',
      scrollbarColor: isDark ? '#334155 transparent' : '#E2E8F0 transparent',
    },
  }
}
