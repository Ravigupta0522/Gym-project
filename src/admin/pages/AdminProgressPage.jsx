import { useState } from 'react'
import { TrendingUp, Scale, Activity, Plus, X, ArrowUp, ArrowDown } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar
} from 'recharts'
import { useAdminTheme } from '../utils/adminDark'

const members = [
  { id: 'M001', name: 'Alex Johnson', plan: 'Elite',   avatar: 'AJ', color: '#10B981' },
  { id: 'M002', name: 'Emma Wilson',  plan: 'Premium', avatar: 'EW', color: '#0EA5E9' },
  { id: 'M003', name: 'Ryan Parker',  plan: 'Elite',   avatar: 'RP', color: '#8B5CF6' },
]
const weightData = [
  { month: 'Jan', Alex: 88, Emma: 72, Ryan: 95 },
  { month: 'Feb', Alex: 86, Emma: 70.5, Ryan: 93 },
  { month: 'Mar', Alex: 84.5, Emma: 69, Ryan: 91 },
  { month: 'Apr', Alex: 83, Emma: 68, Ryan: 90 },
  { month: 'May', Alex: 81.5, Emma: 67, Ryan: 88.5 },
  { month: 'Jun', Alex: 80, Emma: 66, Ryan: 87 },
]
const memberProgress = {
  M001: { name: 'Alex Johnson', goal: 'Muscle Gain', startDate: 'Jan 2025', current: { weight: 80, bmi: 24.2, fat: 15.2, muscle: 42.8, chest: 102, waist: 82, hips: 96 }, start: { weight: 88, bmi: 26.7, fat: 21.0, muscle: 38.5, chest: 98, waist: 90, hips: 98 } },
  M002: { name: 'Emma Wilson',  goal: 'Weight Loss', startDate: 'Feb 2025', current: { weight: 66, bmi: 23.5, fat: 24.5, muscle: 28.2, chest: 88, waist: 68, hips: 92 }, start: { weight: 72, bmi: 25.6, fat: 30.2, muscle: 25.0, chest: 91, waist: 75, hips: 96 } },
  M003: { name: 'Ryan Parker',  goal: 'Strength',   startDate: 'Jan 2025', current: { weight: 87, bmi: 25.8, fat: 18.5, muscle: 45.2, chest: 108, waist: 88, hips: 100 }, start: { weight: 95, bmi: 28.2, fat: 24.0, muscle: 40.0, chest: 104, waist: 96, hips: 104 } },
}

function DeltaChip({ current, start, unit = '', inverse = false }) {
  const delta = parseFloat((current - start).toFixed(1))
  const positive = inverse ? delta < 0 : delta > 0
  const color = positive ? '#10B981' : '#EF4444'
  const bg = positive ? '#ECFDF5' : '#FEF2F2'
  return (
    <span style={{ background: bg, color, fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '20px', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
      {delta > 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
      {Math.abs(delta)}{unit}
    </span>
  )
}

export default function AdminProgressPage() {
  const D = useAdminTheme()
  const [selectedMember, setSelectedMember] = useState('M001')
  const [showAddRecord, setShowAddRecord] = useState(false)
  const [activeTab, setActiveTab] = useState('Overview')
  const progress = memberProgress[selectedMember]

  const tabs = ['Overview', 'Weight Chart', 'Measurements', 'Comparison']
  const gridColor = D.isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9'
  const tickColor = D.isDark ? '#64748B' : '#94A3B8'
  const tooltipStyle = { borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.isDark ? '#1E293B' : '#fff', color: D.text, fontSize: '12px' }
  const cardStyle = { ...D.card, padding: '20px' }

  const inputStyle = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box' }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Progress Tracking</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Monitor member body composition and fitness progress</p>
        </div>
        <button onClick={() => setShowAddRecord(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)', width: 'fit-content' }}>
          <Plus size={16} /> Add Record
        </button>
      </div>

      {/* Member Selector */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {members.map(m => (
          <button key={m.id} onClick={() => setSelectedMember(m.id)} style={{
            display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '12px',
            border: `2px solid ${selectedMember === m.id ? m.color : D.borderMd}`,
            background: selectedMember === m.id ? `${m.color}18` : D.cardFlat.background,
            cursor: 'pointer', transition: 'all 0.2s',
          }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700 }}>{m.avatar}</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: D.text }}>{m.name}</div>
              <div style={{ fontSize: '11px', color: D.muted }}>{m.plan}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        {[
          { icon: Scale,      label: 'Current Weight', value: `${progress.current.weight} kg`, delta: <DeltaChip current={progress.current.weight} start={progress.start.weight} unit="kg" inverse={true} />, bg: 'linear-gradient(135deg,#10B981,#059669)' },
          { icon: Activity,   label: 'BMI',            value: progress.current.bmi, delta: <DeltaChip current={progress.current.bmi} start={progress.start.bmi} inverse={true} />, bg: 'linear-gradient(135deg,#0EA5E9,#0284C7)' },
          { icon: TrendingUp, label: 'Body Fat %',     value: `${progress.current.fat}%`, delta: <DeltaChip current={progress.current.fat} start={progress.start.fat} unit="%" inverse={true} />, bg: 'linear-gradient(135deg,#EF4444,#DC2626)' },
          { icon: TrendingUp, label: 'Muscle Mass',    value: `${progress.current.muscle} kg`, delta: <DeltaChip current={progress.current.muscle} start={progress.start.muscle} unit="kg" />, bg: 'linear-gradient(135deg,#8B5CF6,#7C3AED)' },
        ].map(s => (
          <div key={s.label} style={cardStyle}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><s.icon size={20} color="#fff" /></div>
              <div>
                <div style={{ fontSize: '21px', fontWeight: 700, color: D.text, lineHeight: 1.2 }}>{s.value}</div>
                <div style={{ fontSize: '11.5px', color: D.muted, marginBottom: '4px' }}>{s.label}</div>
                {s.delta}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="overflow-x-auto w-full mb-5">
        <div style={{ display: 'flex', gap: '4px', background: D.isDark ? '#0F172A' : '#F1F5F9', borderRadius: '12px', padding: '4px', width: 'max-content' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '8px 16px', borderRadius: '9px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', background: activeTab === t ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: activeTab === t ? D.text : D.muted, boxShadow: activeTab === t ? '0 1px 4px rgba(0,0,0,0.12)' : 'none', transition: 'all 0.2s' }}>{t}</button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'Overview' && (
        <div className="admin-grid-1-1">
          <div style={cardStyle}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Body Measurements</h3>
            {[['Chest', 'chest', 'cm'], ['Waist', 'waist', 'cm'], ['Hips', 'hips', 'cm']].map(([label, key, unit]) => (
              <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <span style={{ fontSize: '12.5px', color: D.muted, width: '60px', flexShrink: 0 }}>{label}</span>
                <div style={{ flex: 1, height: '8px', background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(progress.current[key] / 130) * 100}%`, background: 'linear-gradient(90deg,#10B981,#0EA5E9)', borderRadius: '99px' }} />
                </div>
                <span style={{ fontSize: '13px', fontWeight: 700, color: D.text, width: '55px', textAlign: 'right' }}>{progress.current[key]} {unit}</span>
                <DeltaChip current={progress.current[key]} start={progress.start[key]} unit="cm" inverse={key === 'waist'} />
              </div>
            ))}
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Progress Summary</h3>
            {[
              { label: 'Goal',          value: progress.goal },
              { label: 'Tracking Since', value: progress.startDate },
              { label: 'Weight Lost',   value: `${(progress.start.weight - progress.current.weight).toFixed(1)} kg` },
              { label: 'Fat % Reduced', value: `${(progress.start.fat - progress.current.fat).toFixed(1)}%` },
              { label: 'Muscle Gained', value: `${(progress.current.muscle - progress.start.muscle).toFixed(1)} kg` },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: D.divider }}>
                <span style={{ fontSize: '12.5px', color: D.muted, fontWeight: 500 }}>{item.label}</span>
                <span style={{ fontSize: '13px', color: D.text, fontWeight: 700 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weight Chart Tab */}
      {activeTab === 'Weight Chart' && (
        <div style={cardStyle}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 20px' }}>Weight Progression (kg)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Line type="monotone" dataKey="Alex" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4, fill: '#10B981' }} />
              <Line type="monotone" dataKey="Emma" stroke="#0EA5E9" strokeWidth={2.5} dot={{ r: 4, fill: '#0EA5E9' }} />
              <Line type="monotone" dataKey="Ryan" stroke="#8B5CF6" strokeWidth={2.5} dot={{ r: 4, fill: '#8B5CF6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Measurements Tab */}
      {activeTab === 'Measurements' && (
        <div style={cardStyle}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 20px' }}>Body Measurements — {progress.name}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
            {[
              { label: 'Chest',       current: progress.current.chest,  start: progress.start.chest,  unit: 'cm' },
              { label: 'Waist',       current: progress.current.waist,  start: progress.start.waist,  unit: 'cm' },
              { label: 'Hips',        current: progress.current.hips,   start: progress.start.hips,   unit: 'cm' },
              { label: 'Weight',      current: progress.current.weight, start: progress.start.weight, unit: 'kg' },
              { label: 'Body Fat',    current: progress.current.fat,    start: progress.start.fat,    unit: '%' },
              { label: 'Muscle Mass', current: progress.current.muscle, start: progress.start.muscle, unit: 'kg' },
            ].map(m => (
              <div key={m.label} style={{ ...D.row, borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: D.muted, fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: D.text, marginBottom: '4px' }}>{m.current}<span style={{ fontSize: '13px', color: D.muted }}>{m.unit}</span></div>
                <div style={{ fontSize: '11px', color: D.muted, marginBottom: '6px' }}>Was: {m.start}{m.unit}</div>
                <DeltaChip current={m.current} start={m.start} unit={m.unit} inverse={['Waist', 'Body Fat', 'Weight'].includes(m.label)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comparison Tab */}
      {activeTab === 'Comparison' && (
        <div style={cardStyle}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 20px' }}>Before vs After — All Members</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[{ name: 'Alex J.', before: 88, after: 80 }, { name: 'Emma W.', before: 72, after: 66 }, { name: 'Ryan P.', before: 95, after: 87 }]} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <Tooltip formatter={v => `${v} kg`} contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Bar dataKey="before" name="Start Weight (kg)" fill={D.isDark ? '#334155' : '#94A3B8'} radius={[5, 5, 0, 0]} />
              <Bar dataKey="after" name="Current Weight (kg)" fill="#10B981" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Add Record Modal */}
      {showAddRecord && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '580px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: D.isDark ? '#1E293B' : '#fff', zIndex: 1 }}>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>Add Progress Record</h3>
              <button onClick={() => setShowAddRecord(false)} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-0">
                {[['Weight (kg)', 'weight', '80.5'], ['BMI', 'bmi', '24.2'], ['Body Fat (%)', 'fat', '15.2'], ['Muscle Mass (kg)', 'muscle', '42.8'], ['Chest (cm)', 'chest', '102'], ['Waist (cm)', 'waist', '82'], ['Hips (cm)', 'hips', '96']].map(([label, key, ph]) => (
                  <div key={key} style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
                    <input type="number" placeholder={ph} style={inputStyle} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
                <button onClick={() => setShowAddRecord(false)} style={{ padding: '10px 18px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                <button onClick={() => setShowAddRecord(false)} style={{ padding: '10px 18px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Save Record</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
