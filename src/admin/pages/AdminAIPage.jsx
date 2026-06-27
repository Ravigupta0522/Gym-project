import { useState, useRef, useEffect } from 'react'
import { Sparkles, Send, TrendingUp, Users, DollarSign, Activity, Brain, RefreshCw, Lightbulb, AlertTriangle, CheckCircle } from 'lucide-react'
import { useAdminTheme } from '../utils/adminDark'

// ─── AI Insights Data ────────────────────────────────────────────
const insights = [
  { id: 1, icon: TrendingUp, color: '#10B981', bg: '#ECFDF5', type: 'Revenue', title: 'Revenue increased 18% this month', desc: 'July revenue hit ₹7.2L — the highest in 2025. Premium plan upgrades drove most of the growth. Consider running another upgrade campaign next month.' },
  { id: 2, icon: AlertTriangle, color: '#F59E0B', bg: '#FFF7ED', type: 'Membership', title: '15 memberships expire this week', desc: 'Action needed: 9 Elite and 6 Premium members expire before Sunday. Sending renewal reminders now can recover ~₹95,000 in potential revenue.' },
  { id: 3, icon: Activity, color: '#0EA5E9', bg: '#E0F2FE', type: 'Attendance', title: 'Peak attendance: 6 PM – 8 PM', desc: 'Evening sessions are 41% busier than morning slots. Adding one extra CrossFit class at 6:30 PM could serve 25–30 additional members daily.' },
  { id: 4, icon: Sparkles, color: '#8B5CF6', bg: '#EDE9FE', type: 'Classes', title: 'CrossFit is your most popular class', desc: 'CrossFit sessions run at 97% capacity on average. Consider adding a second daily slot or introducing advanced-level CrossFit to reduce waitlists.' },
  { id: 5, icon: Users, color: '#EC4899', bg: '#FDF2F8', type: 'Growth', title: 'Member retention rate is 82%', desc: 'Above the industry average of 76%. However, 18% of members who did not renew cited "lack of personalized training". Consider pairing inactive members with trainers.' },
  { id: 6, icon: DollarSign, color: '#14B8A6', bg: '#F0FDFA', type: 'Payments', title: '₹1.2L in pending collections', desc: '14 members have overdue payments. Automated WhatsApp reminders at 7 days, 3 days, and 1 day before expiry could recover 70% of pending dues.' },
]

const chatHistory = [
  { role: 'assistant', text: "Hello! I'm your AI Gym Assistant 🤖 I have access to all your gym's data — members, revenue, attendance, and more. Ask me anything!", time: '2:47 PM' },
  { role: 'user', text: 'What is my revenue trend this month?', time: '2:47 PM' },
  { role: 'assistant', text: 'Your July revenue is ₹7.2L, which is an 18.4% increase compared to June (₹6.1L). The growth is primarily driven by:\n\n• 12 Premium → Elite upgrades (₹48,000 in upsells)\n• 34 new member registrations\n• Renewal of 86 existing memberships\n\nAt this pace, you\'re on track to cross ₹85L annual revenue. 🎯', time: '2:47 PM' },
]

const quickPrompts = [
  'How many members expire this week?',
  'Which class has the most bookings?',
  'What is my churn rate this quarter?',
  'Show top performing trainers',
  'Revenue comparison: last 3 months',
  'Which plan generates the most income?',
]

function Card({ children, style = {} }) {
  const D = useAdminTheme()
  return (
    <div style={{ ...D.card, padding: '20px', ...style }}>
      {children}
    </div>
  )
}

export default function AdminAIPage() {
  const D = useAdminTheme()
  const [messages, setMessages] = useState(chatHistory)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [activeInsight, setActiveInsight] = useState(0)
  const chatRef = useRef(null)

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages, isTyping])

  const aiResponses = {
    'expire': 'This week, **15 memberships** are expiring:\n\n• 9 Elite members (₹80,991 potential revenue)\n• 6 Premium members (₹29,994 potential revenue)\n\nI recommend sending a WhatsApp + email reminder today. Would you like me to draft the message?',
    'class': 'Your top 3 classes by bookings:\n\n1. 🏋️ CrossFit — 97% capacity (avg 28/30 seats)\n2. 🧘 Yoga Flow — 90% capacity (avg 18/20 seats)\n3. 💃 Zumba — 87% capacity (avg 26/30 seats)\n\nCrossfit runs a waitlist of 12 members. Consider adding a 2nd slot!',
    'churn': 'Q2 2025 Churn Analysis:\n\n• Churn Rate: **18.2%** (industry avg: 24%)\n• Main reasons: Schedule conflicts (38%), Price sensitivity (31%), Relocation (18%)\n• At-risk members flagged: 34 (inactive 14+ days)\n\nPro tip: A personal trainer check-in call reduces churn by 42%.',
    'trainer': 'Top Trainer Performance — July 2025:\n\n1. 🥇 Mike Torres — 48 classes, ₹1.82L revenue, ⭐ 4.9\n2. 🥈 Priya Kapoor — 42 classes, ₹1.56L revenue, ⭐ 4.8\n3. 🥉 Lisa Roberts — 36 classes, ₹1.34L revenue, ⭐ 4.7\n\nAll trainers exceed minimum class targets. Consider bonus incentives!',
  }

  const getAIResponse = (msg) => {
    const lower = msg.toLowerCase()
    for (const [key, val] of Object.entries(aiResponses)) {
      if (lower.includes(key)) return val
    }
    return `Great question! Based on your gym's current data:\n\nRevenue: ₹7.2L (July) | Members: 2,847 | Active: 2,301\n\nFor "${msg}", I'd recommend checking the Reports section for detailed analytics. I can also help you generate a custom report — just let me know what specific metric you need! 📊`
  }

  const sendMessage = (text) => {
    const msg = text || input.trim()
    if (!msg) return
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { role: 'user', text: msg, time: now }])
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      const response = getAIResponse(msg)
      setMessages(prev => [...prev, { role: 'assistant', text: response, time: now }])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#8B5CF6,#0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Brain size={20} color="#fff" />
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>AI Gym Assistant</h1>
            <span style={{ background: 'linear-gradient(135deg,#10B981,#0EA5E9)', color: '#fff', fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '6px' }}>BETA</span>
          </div>
          <p style={{ fontSize: '13px', color: D.muted, margin: 0 }}>Powered by your gym's live data — ask anything about revenue, members, or operations</p>
        </div>
      </div>

      <div className="admin-grid-ai-layout" style={{ alignItems: 'start' }}>
        {/* Chat Interface */}
        <Card style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '640px' }}>
          {/* Chat Header */}
          <div style={{ padding: '16px 20px', borderBottom: D.divider, display: 'flex', alignItems: 'center', gap: '12px', background: D.isDark ? 'linear-gradient(135deg,#064e3b,#0c4a6e)' : 'linear-gradient(135deg,#F0FDF4,#E0F2FE)' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg,#8B5CF6,#0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <Sparkles size={20} color="#fff" />
              <span style={{ position: 'absolute', bottom: '1px', right: '1px', width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', border: `2px solid ${D.isDark ? '#1e293b' : '#fff'}` }} />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: D.text }}>FitPro AI Assistant</div>
              <div style={{ fontSize: '11.5px', color: D.isDark ? '#34D399' : '#059669', fontWeight: 600 }}>● Online — analyzing your gym data</div>
            </div>
          </div>

          {/* Messages */}
          <div ref={chatRef} style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', scrollbarWidth: 'thin', scrollbarColor: `${D.border} transparent` }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', flexDirection: m.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end' }}>
                {m.role === 'assistant' && (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg,#8B5CF6,#0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Sparkles size={14} color="#fff" />
                  </div>
                )}
                <div style={{ maxWidth: '75%' }}>
                  <div style={{
                    padding: '12px 16px', borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    background: m.role === 'user' ? 'linear-gradient(135deg,#10B981,#059669)' : (D.isDark ? '#0F172A' : '#F8FAFC'),
                    color: m.role === 'user' ? '#fff' : D.text,
                    fontSize: '13px', lineHeight: 1.6, whiteSpace: 'pre-line',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    border: m.role === 'assistant' ? `1px solid ${D.border}` : 'none',
                  }}>
                    {m.text}
                  </div>
                  <div style={{ fontSize: '10.5px', color: D.muted, marginTop: '4px', textAlign: m.role === 'user' ? 'right' : 'left', paddingLeft: m.role === 'assistant' ? '4px' : 0, paddingRight: m.role === 'user' ? '4px' : 0 }}>{m.time}</div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg,#8B5CF6,#0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={14} color="#fff" />
                </div>
                <div style={{ padding: '12px 16px', borderRadius: '18px 18px 18px 4px', background: D.isDark ? '#0F172A' : '#F8FAFC', border: `1px solid ${D.border}`, display: 'flex', gap: '4px', alignItems: 'center' }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: D.muted, animation: `bounce 1s ease ${i * 0.15}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div style={{ padding: '10px 20px 6px', borderTop: D.divider, display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {quickPrompts.map(p => (
              <button key={p} onClick={() => sendMessage(p)} style={{ padding: '5px 11px', borderRadius: '20px', border: `1px solid ${D.border}`, background: D.isDark ? '#0F172A' : '#F8FAFC', color: D.textSub, fontSize: '11.5px', fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#10B981'; e.currentTarget.style.color = '#059669' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = D.border; e.currentTarget.style.color = D.textSub }}
              >{p}</button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: D.divider, display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask about revenue, members, classes..."
              style={{ flex: 1, height: '42px', ...D.input, padding: '0 14px', fontSize: '13.5px', boxSizing: 'border-box' }}
            />
            <button onClick={() => sendMessage()} style={{ width: '42px', height: '42px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16,185,129,0.35)', flexShrink: 0 }}>
              <Send size={18} color="#fff" />
            </button>
          </div>
        </Card>

        {/* Insights Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Card style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lightbulb size={16} color="#F59E0B" /> AI Insights
              </h3>
              <button style={{ ...D.btn, borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600 }}>
                <RefreshCw size={12} /> Refresh
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {insights.map((ins, i) => (
                <div key={ins.id} onClick={() => setActiveInsight(i)} style={{
                  padding: '12px', borderRadius: '12px', background: activeInsight === i ? D.statusBg(ins.color) : (D.isDark ? '#0F172A' : '#F8FAFC'),
                  border: `1px solid ${activeInsight === i ? ins.color + '40' : (D.isDark ? 'transparent' : '#F1F5F9')}`,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: D.statusBg(ins.color), border: `1px solid ${ins.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <ins.icon size={15} color={ins.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: ins.color, fontWeight: 700, textTransform: 'uppercase', marginBottom: '2px' }}>{ins.type}</div>
                      <div style={{ fontSize: '12.5px', fontWeight: 600, color: D.text, lineHeight: 1.4 }}>{ins.title}</div>
                    </div>
                  </div>
                  {activeInsight === i && (
                    <div style={{ fontSize: '12px', color: D.textSub, marginTop: '8px', paddingTop: '8px', borderTop: `1px solid ${D.border}`, lineHeight: 1.6 }}>
                      {ins.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* AI Capabilities */}
          <Card style={{ background: D.isDark ? 'linear-gradient(135deg,rgba(16,185,129,0.12),rgba(14,165,233,0.12))' : 'linear-gradient(135deg,#F0FDF4,#E0F2FE)', border: D.isDark ? '1px solid rgba(16,185,129,0.2)' : 'none' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 700, color: D.text, margin: '0 0 12px' }}>AI Capabilities</h4>
            {['Revenue & profit analysis', 'Membership expiry predictions', 'Attendance pattern detection', 'Trainer performance ranking', 'Class popularity trends', 'Churn risk identification'].map(cap => (
              <div key={cap} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <CheckCircle size={14} color="#10B981" />
                <span style={{ fontSize: '12.5px', color: D.textSub }}>{cap}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }`}</style>
    </div>
  )
}
