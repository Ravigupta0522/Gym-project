import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import {
  LayoutDashboard, Dumbbell, Apple, TrendingUp, Calendar,
  Trophy, LogOut, Bell, Flame, Target, Clock, Star,
  BarChart3, CheckCircle2, Plus, Play, Zap, ArrowUp,
  ArrowDown, Activity, CreditCard, Users, BookOpen, Award,
  ChevronRight, X, Check, QrCode
} from 'lucide-react'
import { logout, checkAuth } from '../store/authSlice'
import { bookClass, cancelBooking } from '../store/gymDataSlice'
import toast from 'react-hot-toast'
import { LineChart, Line, AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { attendanceAPI, workoutsAPI } from '../services/api'
import { Html5Qrcode } from 'html5-qrcode'


// ── Mock Progress Data ─────────────────────────────────────────
const progressData = [
  { week: 'W1', weight: 82, bodyFat: 24, muscle: 58 },
  { week: 'W2', weight: 81.2, bodyFat: 23.5, muscle: 58.4 },
  { week: 'W3', weight: 80.5, bodyFat: 23, muscle: 58.8 },
  { week: 'W4', weight: 79.8, bodyFat: 22.4, muscle: 59.2 },
  { week: 'W5', weight: 79.1, bodyFat: 21.8, muscle: 59.7 },
  { week: 'W6', weight: 78.3, bodyFat: 21.2, muscle: 60.1 },
  { week: 'W7', weight: 77.5, bodyFat: 20.5, muscle: 60.6 },
  { week: 'W8', weight: 77.1, bodyFat: 20.1, muscle: 61.0 },
]

const weeklyData = [
  { day: 'Mon', calories: 2100, weight: 78.5 },
  { day: 'Tue', calories: 1850, weight: 78.2 },
  { day: 'Wed', calories: 2300, weight: 78.0 },
  { day: 'Thu', calories: 1900, weight: 77.8 },
  { day: 'Fri', calories: 2050, weight: 77.5 },
  { day: 'Sat', calories: 2400, weight: 77.3 },
  { day: 'Sun', calories: 1750, weight: 77.1 },
]

const recentWorkouts = [
  { name: 'Upper Body Strength', date: 'Today, 7:00 AM', duration: '58 min', calories: 420, trainer: 'Marcus R.', status: 'completed' },
  { name: 'HIIT Cardio Blast',   date: 'Yesterday, 6:30 PM', duration: '32 min', calories: 380, trainer: 'James T.', status: 'completed' },
  { name: 'Yoga & Flexibility',  date: '2 days ago', duration: '65 min', calories: 190, trainer: 'Aisha P.', status: 'completed' },
  { name: 'Leg Day Power',       date: '3 days ago', duration: '70 min', calories: 510, trainer: 'Marcus R.', status: 'completed' },
]

const todayPlan = [
  { time: '7:00 AM', label: 'Morning Strength Session', type: 'Workout', done: true },
  { time: '9:30 AM', label: 'High-Protein Breakfast', type: 'Meal', done: true },
  { time: '1:00 PM', label: 'Post-Workout Nutrition', type: 'Meal', done: true },
  { time: '5:00 PM', label: 'Yoga Recovery Class', type: 'Class', done: false },
  { time: '7:30 PM', label: 'Dinner: Chicken + Brown Rice', type: 'Meal', done: false },
  { time: '10:00 PM', label: 'Casein Protein + Sleep', type: 'Supplement', done: false },
]

const achievements = [
  { emoji: '🏆', name: 'First Week', desc: 'Completed your first 7 days', unlocked: true },
  { emoji: '🔥', name: 'Streak Master', desc: '10 days consecutive workouts', unlocked: true },
  { emoji: '💪', name: 'Strength Surge', desc: 'Bench press personal record', unlocked: true },
  { emoji: '⚡', name: 'HIIT Hero', desc: 'Completed 10 HIIT sessions', unlocked: false },
  { emoji: '🎯', name: 'Goal Crusher', desc: 'Hit your monthly target', unlocked: false },
  { emoji: '🌟', name: 'Elite Status', desc: 'Top 5% performance rank', unlocked: false },
]

const macros = [
  { name: 'Protein', current: 148, goal: 160, color: '#10B981', unit: 'g' },
  { name: 'Carbs',   current: 210, goal: 250, color: '#38BDF8', unit: 'g' },
  { name: 'Fats',    current: 52,  goal: 65,  color: '#F59E0B', unit: 'g' },
  { name: 'Calories',current: 1860,goal: 2100,color: '#8B5CF6', unit: 'kcal' },
]

// ── Sidebar Nav ────────────────────────────────────────────────
const sideNav = [
  { id: 'overview',    icon: LayoutDashboard, label: 'Overview' },
  { id: 'membership',  icon: CreditCard,       label: 'My Membership' },
  { id: 'classes',     icon: BookOpen,          label: 'Classes' },
  { id: 'trainers',    icon: Users,             label: 'Trainers' },
  { id: 'workouts',    icon: Dumbbell,          label: 'Workouts' },
  { id: 'nutrition',   icon: Apple,             label: 'Nutrition' },
  { id: 'progress',    icon: TrendingUp,        label: 'Progress' },
  { id: 'achievements',icon: Trophy,            label: 'Achievements' },
]

// ── Overview Panel ─────────────────────────────────────────────
function OverviewPanel({ user, gymData, onScanClick }) {
  const attendance = user?.attendance || gymData.attendance
  const userMembership = user?.userMembership || gymData.userMembership
  const { membershipPlans, trainers } = gymData
  const currentPlan = membershipPlans.find(p => p.id === userMembership?.planId || p._id === userMembership?.planId)
  const assignedTrainer = trainers.find(t => t.id === userMembership?.assignedTrainerId || t._id === userMembership?.assignedTrainerId)
  const attendancePct = attendance.total > 0 ? Math.round((attendance.present / attendance.total) * 100) : 0

  const todayStats = [
    { icon: Flame,    label: 'Calories Burned', value: '520',  unit: 'kcal',   change: '+12%',    up: true,  color: 'text-orange-500', bg: 'bg-orange-50' },
    { icon: Activity, label: 'Attendance',      value: `${attendancePct}`, unit: '%', change: `${attendance.present}/${attendance.total} days`, up: true, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { icon: Target,   label: 'Goal Progress',   value: '74',   unit: '%',      change: 'on track', up: true,  color: 'text-sky-600',    bg: 'bg-sky-50' },
    { icon: Flame,    label: 'Current Streak',  value: String(attendance.streak), unit: 'days', change: '🔥 Keep going!', up: true, color: 'text-red-500', bg: 'bg-red-50' },
  ]

  const todayDate = new Date().toISOString().slice(0, 10)
  const todayLocalStr = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const isCheckedInToday = attendance?.lastVisit === todayDate || attendance?.lastVisit === todayLocalStr

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="glass-card p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="font-heading text-xl font-bold text-gray-900">
              Good morning, {user?.name?.split(' ')[0] || 'Champion'} {user?.avatar || '💪'}
            </div>
            <p className="text-sm text-gray-500 mt-0.5">
              You're on a <span className="text-emerald-600 font-bold">{attendance.streak}-day streak</span>! Keep crushing it.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-gray-400">Current Plan</div>
              <div className="font-heading text-sm font-bold gradient-text-emerald">{currentPlan?.name || user?.plan || 'Warrior'}</div>
            </div>
            {isCheckedInToday ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200">
                <CheckCircle2 size={13} /> Checked In Today
              </span>
            ) : (
              <button onClick={onScanClick} className="btn-primary text-xs py-2 px-3 bg-gradient-to-br from-emerald-600 to-teal-600 shadow-md flex items-center gap-1.5">
                <QrCode size={13} /> Scan Gym QR
              </button>
            )}
            <Link to="/membership" className="btn-primary text-xs py-2 px-4">
              <Zap size={12} /> Upgrade
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {todayStats.map(({ icon: Icon, label, value, unit, change, up, color, bg }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass-card p-5">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <div className="font-heading text-2xl font-extrabold text-gray-900">{value}<span className="text-sm font-normal text-gray-400 ml-1">{unit}</span></div>
            <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            <div className={`flex items-center gap-1 text-xs font-semibold mt-1.5 ${up ? 'text-emerald-600' : 'text-red-500'}`}>
              {up ? <ArrowUp size={11} /> : <ArrowDown size={11} />}{change}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Membership + Trainer quick cards */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* My Membership Quick View */}
        <div className="glass-card p-5 border-l-4" style={{ borderLeftColor: currentPlan?.color || '#10B981' }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-heading text-sm font-bold text-gray-900 flex items-center gap-2">
              <CreditCard size={15} className="text-emerald-500" /> My Membership
            </h3>
            <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: currentPlan?.color || '#10B981' }}>
              {currentPlan?.name || 'Premium'}
            </span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-2xl font-extrabold text-gray-900">₹{currentPlan?.price?.toLocaleString() || '4,999'}<span className="text-sm font-normal text-gray-400">/mo</span></div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Days Left</div>
              <div className="font-heading text-lg font-bold text-orange-500">{userMembership?.daysLeft || 22}</div>
            </div>
          </div>
          <div className="h-1.5 rounded-full bg-gray-100 mb-2">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
              style={{ width: `${((30 - (userMembership?.daysLeft || 22)) / 30) * 100}%` }} />
          </div>
          <p className="text-xs text-gray-400">Expires: {userMembership?.endDate ? new Date(userMembership.endDate).toISOString().slice(0, 10) : '2025-07-01'}</p>
        </div>

        {/* Assigned Trainer Quick View */}
        <div className="glass-card p-5">
          <h3 className="font-heading text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
            <Users size={15} className="text-emerald-500" /> My Trainer
          </h3>
          {assignedTrainer ? (
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                style={{ background: assignedTrainer.avatarBg }}>
                {assignedTrainer.avatar}
              </div>
              <div className="flex-1">
                <div className="font-heading text-base font-bold text-gray-900">{assignedTrainer.name}</div>
                <div className="text-xs text-gray-500">{assignedTrainer.specialty}</div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-xs text-amber-500 font-semibold">
                    <Star size={11} fill="#F59E0B" /> {assignedTrainer.rating}
                  </span>
                  <span className="text-xs text-gray-400">{assignedTrainer.experience} yrs exp</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">{assignedTrainer.status}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-400">No trainer assigned yet</p>
          )}
        </div>
      </div>

      {/* Today's Plan + Weekly Chart */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="glass-card p-6">
          <h3 className="font-heading text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-emerald-500" /> Today's Plan
          </h3>
          <div className="space-y-2.5">
            {todayPlan.map(({ time, label, type, done }) => (
              <div key={time} className={`flex items-center gap-3 py-2 px-3 rounded-xl transition-all ${done ? 'bg-emerald-50/60' : 'bg-gray-50'}`}>
                <CheckCircle2 size={15} className={done ? 'text-emerald-500' : 'text-gray-300'} />
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-semibold truncate ${done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{label}</div>
                  <div className="text-xs text-gray-400">{time}</div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                  type === 'Workout' ? 'bg-emerald-100 text-emerald-700' :
                  type === 'Meal' ? 'bg-sky-100 text-sky-700' :
                  type === 'Class' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                }`}>{type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-heading text-base font-bold text-gray-900 mb-4">Weekly Calories</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Area type="monotone" dataKey="calories" stroke="#10B981" strokeWidth={2} fill="url(#calGrad)" dot={{ fill: '#10B981', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

// ── Membership Panel ───────────────────────────────────────────
function MembershipPanel({ user, gymData, dispatch }) {
  const attendance = user?.attendance || gymData.attendance
  const userMembership = user?.userMembership

  // planId may be populated object OR just an ID string (depends on API)
  const planObj = typeof userMembership?.planId === 'object' ? userMembership?.planId : null
  const planName = planObj?.name || 'N/A'
  const planPrice = planObj?.price
  const planDuration = planObj?.duration
  const planFeatures = planObj?.features || []
  const planColor = planObj?.color || '#10B981'

  // Calculate live days left from endDate
  const endDate = userMembership?.endDate ? new Date(userMembership.endDate) : null
  const startDate = userMembership?.startDate ? new Date(userMembership.startDate) : null
  const now = new Date()
  const liveDaysLeft = endDate ? Math.max(0, Math.ceil((endDate - now) / (1000 * 60 * 60 * 24))) : 0

  // Total plan days = start → end
  const totalDays = (startDate && endDate) ? Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) : 30
  const usedDays = totalDays - liveDaysLeft
  const progressPct = totalDays > 0 ? Math.min(100, Math.round((usedDays / totalDays) * 100)) : 0

  const isExpired = liveDaysLeft === 0 && endDate && now > endDate
  const isExpiring = liveDaysLeft > 0 && liveDaysLeft <= 7

  const fmt = (d) => d ? d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-xl font-bold text-gray-900">My Membership</h2>

      {/* Current Plan Card */}
      <div className="glass-card p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100" style={{ borderLeft: `4px solid ${planColor}` }}>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1">Current Plan</div>
            <div className="font-heading text-3xl font-extrabold text-gray-900">{planName}</div>
            {planPrice && (
              <div className="text-lg font-bold text-gray-600 mt-1">
                ₹{planPrice?.toLocaleString()}
                <span className="text-sm font-normal text-gray-400"> / {planDuration}</span>
              </div>
            )}
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400 mb-1">Status</div>
            <span className={`px-4 py-1.5 rounded-full text-white text-xs font-bold ${isExpired ? 'bg-red-500' : isExpiring ? 'bg-orange-500' : 'bg-emerald-500'}`}>
              {isExpired ? 'Expired ✗' : isExpiring ? 'Expiring Soon ⚠️' : 'Active ✓'}
            </span>
          </div>
        </div>

        {/* Start → End Dates */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <div className="bg-white/70 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-1">Start Date</div>
            <div className="text-sm font-bold text-gray-900">{fmt(startDate)}</div>
          </div>
          <div className="bg-white/70 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-1">Expiry Date</div>
            <div className={`text-sm font-bold ${isExpired ? 'text-red-500' : isExpiring ? 'text-orange-500' : 'text-gray-900'}`}>
              {fmt(endDate)}
            </div>
          </div>
        </div>

        {/* Days remaining bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1.5">
            <span>Plan Progress ({usedDays} of {totalDays} days used)</span>
            <span className={`font-bold ${isExpired ? 'text-red-500' : isExpiring ? 'text-orange-500' : 'text-emerald-600'}`}>
              {isExpired ? 'Expired' : `${liveDaysLeft} days left`}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/60 border border-emerald-100">
            <div
              className={`h-full rounded-full transition-all ${isExpired ? 'bg-red-400' : isExpiring ? 'bg-orange-400' : 'bg-gradient-to-r from-emerald-500 to-teal-400'}`}
              style={{ width: `${Math.max(3, progressPct)}%` }}
            />
          </div>
        </div>

        {/* Features */}
        {planFeatures.length > 0 && (
          <div className="mt-4 grid sm:grid-cols-2 gap-2">
            {planFeatures.map(f => (
              <div key={f} className="flex items-center gap-2 text-xs text-gray-600">
                <Check size={13} className="text-emerald-500 flex-shrink-0" /> {f}
              </div>
            ))}
          </div>
        )}

        {/* Attendance this month */}
        <div className="mt-4 pt-4 border-t border-emerald-100 flex items-center justify-between">
          <div className="text-xs text-gray-500">Gym Visits This Month</div>
          <div className="font-heading text-sm font-bold text-gray-900">
            {attendance.present} / {attendance.total} days
            <span className="ml-2 text-emerald-600">{attendance.total > 0 ? Math.round((attendance.present / attendance.total) * 100) : 0}%</span>
          </div>
        </div>
      </div>

      {/* Transaction Info box */}
      <div className="glass-card p-5">
        <h3 className="font-heading text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <CreditCard size={15} className="text-emerald-500" /> Membership Summary
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Plan Name', value: planName },
            { label: 'Duration', value: planDuration || '—' },
            { label: 'Start Date', value: fmt(startDate) },
            { label: 'End Date', value: fmt(endDate) },
          ].map(({ label, value }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-400 mb-1">{label}</div>
              <div className="text-sm font-bold text-gray-900">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


// ── Classes Panel ──────────────────────────────────────────────
function ClassesPanel({ gymData, dispatch }) {
  const { classes, bookedClasses } = gymData
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(classes.map(c => c.category))]
  const filtered = filter === 'All' ? classes : classes.filter(c => c.category === filter)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="font-heading text-xl font-bold text-gray-900">Classes</h2>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${filter === cat ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Booked Classes */}
      {bookedClasses.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="font-heading text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500" /> My Booked Classes
          </h3>
          <div className="space-y-2">
            {classes.filter(c => bookedClasses.includes(c.id)).map(cls => (
              <div key={cls.id} className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xs"
                  style={{ background: cls.color }}>{cls.category[0]}</div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-900">{cls.name}</div>
                  <div className="text-xs text-gray-500">{cls.time} · {cls.trainer}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">Booked ✓</span>
                  <button onClick={() => { dispatch(cancelBooking(cls.id)); toast.success('Booking cancelled') }}
                    className="text-xs text-red-500 hover:underline">Cancel</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Classes Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(cls => {
          const isBooked = bookedClasses.includes(cls.id)
          return (
            <motion.div key={cls.id} whileHover={{ y: -3 }} className="glass-card overflow-hidden">
              {/* Color bar */}
              <div className="h-1.5" style={{ background: cls.color }} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0"
                    style={{ background: cls.color }}>
                    {cls.category[0]}
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: cls.bgColor, color: cls.color }}>
                    {cls.category}
                  </span>
                </div>
                <div className="font-heading text-base font-bold text-gray-900 mb-0.5">{cls.name}</div>
                <div className="text-xs text-gray-500 mb-1">🏋️ {cls.trainer}</div>
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                  <span>⏰ {cls.time}</span>
                  <span>⏱ {cls.duration}</span>
                </div>

                {/* Spots bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Spots Available</span>
                    <span className="font-semibold" style={{ color: cls.spots < 5 ? '#EF4444' : '#10B981' }}>
                      {cls.spots}/{cls.totalSpots}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100">
                    <div className="h-full rounded-full transition-all" style={{
                      width: `${(cls.spots / cls.totalSpots) * 100}%`,
                      background: cls.spots < 5 ? '#EF4444' : cls.color
                    }} />
                  </div>
                </div>

                <button
                  disabled={isBooked || cls.spots === 0}
                  onClick={() => {
                    if (!isBooked && cls.spots > 0) {
                      dispatch(bookClass(cls.id))
                      toast.success(`${cls.name} booked! See you there 🏃`)
                    }
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: isBooked ? '#ECFDF5' : cls.spots === 0 ? '#F1F5F9' : cls.color,
                    color: isBooked ? '#059669' : cls.spots === 0 ? '#94A3B8' : '#fff',
                    cursor: isBooked || cls.spots === 0 ? 'not-allowed' : 'pointer'
                  }}>
                  {isBooked ? '✓ Booked' : cls.spots === 0 ? 'Full' : 'Book Now'}
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ── Trainers Panel ─────────────────────────────────────────────
function TrainersPanel({ gymData }) {
  const { trainers, userMembership } = gymData
  const activeTrainers = trainers.filter(t => t.status === 'Active')

  return (
    <div className="space-y-5">
      <h2 className="font-heading text-xl font-bold text-gray-900">Trainers</h2>

      {/* My Assigned Trainer */}
      {userMembership?.assignedTrainerId && (
        <div className="glass-card p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Star size={13} fill="#10B981" /> My Assigned Trainer
          </div>
          {(() => {
            const t = trainers.find(x => x.id === userMembership.assignedTrainerId)
            if (!t) return null
            return (
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
                  style={{ background: t.avatarBg }}>{t.avatar}</div>
                <div>
                  <div className="font-heading text-lg font-bold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.specialty}</div>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className="flex items-center gap-1 text-sm text-amber-500 font-bold"><Star size={13} fill="#F59E0B" />{t.rating}</span>
                    <span className="text-xs text-gray-400">{t.experience} years experience</span>
                    <span className="text-xs text-gray-400">{t.members} members</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">{t.status}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{t.email} · {t.phone}</div>
                </div>
              </div>
            )
          })()}
        </div>
      )}

      {/* All Active Trainers */}
      <div>
        <h3 className="font-heading text-sm font-bold text-gray-600 mb-3 uppercase tracking-wider">All Trainers</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainers.map(t => (
            <motion.div key={t.id} whileHover={{ y: -3 }} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-13 h-13 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: t.avatarBg }}>{t.avatar}</div>
                  <div>
                    <div className="font-heading text-sm font-bold text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.id}</div>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-semibold flex-shrink-0"
                  style={{ background: t.status === 'Active' ? '#ECFDF5' : '#FFF7ED', color: t.status === 'Active' ? '#059669' : '#D97706' }}>
                  {t.status}
                </span>
              </div>
              <div className="text-xs font-semibold px-2 py-1 rounded-full inline-block mb-3"
                style={{ background: '#ECFDF5', color: '#059669' }}>{t.specialty}</div>
              <div className="grid grid-cols-3 gap-2 text-center mb-4">
                <div>
                  <div className="font-heading text-base font-bold text-gray-900">{t.experience}y</div>
                  <div className="text-xs text-gray-400">Exp</div>
                </div>
                <div>
                  <div className="font-heading text-base font-bold text-gray-900 flex items-center justify-center gap-1">
                    <Star size={11} fill="#F59E0B" className="text-amber-400" />{t.rating}
                  </div>
                  <div className="text-xs text-gray-400">Rating</div>
                </div>
                <div>
                  <div className="font-heading text-base font-bold text-gray-900">{t.members}</div>
                  <div className="text-xs text-gray-400">Members</div>
                </div>
              </div>
              <button onClick={() => toast.success(`Session request sent to ${t.name}! 💪`)}
                className="w-full py-2 rounded-xl text-xs font-bold text-emerald-600 border border-emerald-200 hover:bg-emerald-50 transition-all">
                Book Session
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Workouts Panel ─────────────────────────────────────────────
function WorkoutsPanel() {
  const user = useSelector(s => s.auth?.user)
  const [workout, setWorkout] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeDay, setActiveDay] = useState('')
  const [completedExercises, setCompletedExercises] = useState({})

  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  useEffect(() => {
    const fetchUserWorkout = async () => {
      if (!user) return
      try {
        setLoading(true)
        const res = await workoutsAPI.getAll()
        if (res.data.success) {
          const userPlan = res.data.data.find(
            p => p.status === 'Active' && 
            ((p.assignedToName && p.assignedToName.toLowerCase() === user.name.toLowerCase()) || 
             (p.targetUser && p.targetUser === user._id))
          )
          setWorkout(userPlan || null)
          
          const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
          setActiveDay(today)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchUserWorkout()
  }, [user])

  const toggleCompleted = (day, index) => {
    const key = `${day}-${index}`
    setCompletedExercises(prev => {
      const next = { ...prev, [key]: !prev[key] }
      if (next[key]) {
        toast.success('Nice set! Keep it up! 🔥')
      }
      return next
    })
  }

  const getDayProgress = (day) => {
    if (!workout || !workout.exercises) return 0
    const dayExs = workout.exercises.filter(ex => ex.day === day)
    if (dayExs.length === 0) return 0
    const completed = dayExs.filter((_, idx) => completedExercises[`${day}-${idx}`]).length
    return Math.round((completed / dayExs.length) * 100)
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm">Loading your personalized workout plan...</p>
      </div>
    )
  }

  if (!workout) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-gray-900">My Workouts</h2>
        </div>
        <div className="glass-card p-8 text-center max-w-xl mx-auto border border-gray-100 shadow-md">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Dumbbell size={32} className="text-emerald-500" />
          </div>
          <h3 className="font-heading text-lg font-bold text-gray-900 mb-2">No Personalized Workout Assigned</h3>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Aapko abhi tak koi customized workout plan assign nahi kiya gaya hai. Apne trainer ya gym administrator se contact karein taaki aapka daily workout schedule yahan show ho sake.
          </p>
          <button onClick={() => toast.success('Trainer informed! They will assign your plan shortly. 📲')} className="btn-primary text-xs py-2.5 px-6">
            Contact Trainer
          </button>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-heading text-sm font-bold text-gray-900 mb-4">Recent Sessions</h3>
          <div className="space-y-3">
            {recentWorkouts.map(({ name, date, duration, calories, trainer }) => (
              <div key={name} className="glass rounded-2xl p-4 flex items-center gap-4 border border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                  <Dumbbell size={18} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-heading text-sm font-bold text-gray-900 truncate">{name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{date} · Coach {trainer}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-bold text-gray-700">{duration}</div>
                  <div className="text-xs text-emerald-600 font-semibold">{calories} kcal</div>
                </div>
                <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const dayExercises = workout.exercises.filter(ex => ex.day === activeDay)

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-10 -mt-10" />
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
          <div>
            <div className="pill-emerald mb-2 inline-flex"><span className="dot-emerald" />{workout.difficulty}</div>
            <h2 className="font-heading text-2xl font-extrabold text-gray-900">{workout.title}</h2>
            {workout.description && <p className="text-sm text-gray-500 mt-1 max-w-2xl">{workout.description}</p>}
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <div className="bg-white/80 backdrop-blur px-4 py-2.5 rounded-xl border border-emerald-100 text-center">
              <div className="text-xs text-gray-400">Duration</div>
              <div className="font-heading text-sm font-bold text-gray-900">{workout.duration}</div>
            </div>
            <div className="bg-white/80 backdrop-blur px-4 py-2.5 rounded-xl border border-emerald-100 text-center">
              <div className="text-xs text-gray-400">Movements</div>
              <div className="font-heading text-sm font-bold text-emerald-600">{workout.exercises?.length || 0} total</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {DAYS.map(day => {
          const hasExercises = workout.exercises.some(ex => ex.day === day)
          const pct = getDayProgress(day)
          const isActive = activeDay === day

          return (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-shrink-0 px-4 py-3 rounded-2xl border text-left min-w-[120px] transition-all ${
                isActive
                  ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                  : 'bg-white text-gray-700 border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="text-xs font-bold opacity-80">{day.substring(0, 3)}</div>
              <div className="font-heading text-sm font-bold mt-0.5">{day}</div>
              {hasExercises ? (
                <div className="mt-2">
                  <div className={`h-1 rounded-full ${isActive ? 'bg-white/40' : 'bg-gray-100'}`}>
                    <div
                      className={`h-full rounded-full ${isActive ? 'bg-white' : 'bg-emerald-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[10px] mt-1 font-semibold opacity-90">
                    {pct === 100 ? 'Completed ✓' : `${pct}% done`}
                  </div>
                </div>
              ) : (
                <div className="text-[10px] mt-2 opacity-60">Rest Day 💤</div>
              )}
            </button>
          )
        })}
      </div>

      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-heading text-base font-bold text-gray-900">{activeDay}'s Schedule</h3>
          {dayExercises.length > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {dayExercises.filter((_, idx) => completedExercises[`${activeDay}-${idx}`]).length} of {dayExercises.length} completed
            </span>
          )}
        </div>

        {dayExercises.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">💤</div>
            <h4 className="font-heading text-sm font-bold text-gray-900 mb-1">Rest and Recover</h4>
            <p className="text-xs text-gray-400">Aapke is din ke liye koi exercises scheduled nahi hain. Rest logic active hai!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {dayExercises.map((ex, index) => {
              const isCompleted = !!completedExercises[`${activeDay}-${index}`]
              return (
                <div
                  key={index}
                  onClick={() => toggleCompleted(activeDay, index)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isCompleted
                      ? 'bg-emerald-50/50 border-emerald-100 opacity-80'
                      : 'bg-white border-gray-100 hover:border-emerald-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-50 text-gray-400'
                    }`}>
                      <Dumbbell size={18} />
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{ex.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{ex.sets} Sets · {ex.reps} Reps</div>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-200 hover:border-emerald-500'
                  }`}>
                    {isCompleted && <Check size={12} strokeWidth={3} />}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Nutrition Panel ────────────────────────────────────────────
function NutritionPanel() {
  const meals = [
    { name: 'Breakfast', time: '7:30 AM', items: 'Oats + Whey Protein + Banana', cal: 520, logged: true },
    { name: 'Snack', time: '10:30 AM', items: 'Greek Yogurt + Almonds', cal: 280, logged: true },
    { name: 'Lunch', time: '1:00 PM', items: 'Chicken Rice Bowl + Salad', cal: 620, logged: true },
    { name: 'Pre-Workout', time: '4:30 PM', items: 'Banana + Creatine', cal: 120, logged: false },
    { name: 'Dinner', time: '7:30 PM', items: 'Salmon + Sweet Potato + Broccoli', cal: 560, logged: false },
  ]
  return (
    <div className="space-y-5">
      <h2 className="font-heading text-xl font-bold text-gray-900">Nutrition Tracker</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {macros.map(({ name, current, goal, color, unit }) => {
          const pct = Math.min((current / goal) * 100, 100)
          const r = 28, circ = 2 * Math.PI * r
          return (
            <div key={name} className="glass-card p-5 flex flex-col items-center text-center">
              <div className="relative w-16 h-16 mb-3">
                <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
                  <circle cx="32" cy="32" r={r} fill="none" stroke="#f0f0f0" strokeWidth="5" />
                  <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="5"
                    strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-700">{Math.round(pct)}%</span>
                </div>
              </div>
              <div className="font-heading text-sm font-bold text-gray-900">{name}</div>
              <div className="text-xs text-gray-500 mt-0.5">{current}<span className="text-gray-300">/{goal}</span> {unit}</div>
            </div>
          )
        })}
      </div>
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading text-sm font-bold text-gray-900">Today's Meals</h3>
          <button onClick={() => toast.success('Meal logged! 🥗')} className="btn-outline-emerald text-xs py-1.5 px-3" id="log-meal-btn">
            <Plus size={12} /> Log Meal
          </button>
        </div>
        <div className="space-y-2.5">
          {meals.map(({ name, time, items, cal, logged }) => (
            <div key={name} className={`flex items-center gap-3 p-3.5 rounded-xl transition-all ${logged ? 'bg-emerald-50/50' : 'bg-gray-50'}`}>
              <CheckCircle2 size={15} className={logged ? 'text-emerald-500' : 'text-gray-300'} />
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-bold ${logged ? 'text-gray-700' : 'text-gray-500'}`}>{name} <span className="font-normal text-gray-400">· {time}</span></div>
                <div className="text-xs text-gray-400 truncate">{items}</div>
              </div>
              <span className={`text-xs font-semibold ${logged ? 'text-emerald-600' : 'text-gray-400'}`}>{cal} kcal</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Progress Panel ─────────────────────────────────────────────
function ProgressPanel() {
  return (
    <div className="space-y-5">
      <h2 className="font-heading text-xl font-bold text-gray-900">My Progress</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Starting Weight', value: '82 kg', sub: 'Week 1', icon: '📊', color: 'text-gray-600' },
          { label: 'Current Weight', value: '77.1 kg', sub: 'This Week', icon: '⚖️', color: 'text-emerald-600' },
          { label: 'Total Lost', value: '4.9 kg', sub: '8 Weeks', icon: '🎯', color: 'text-sky-600' },
        ].map(({ label, value, sub, icon, color }) => (
          <div key={label} className="glass-card p-5 text-center">
            <div className="text-3xl mb-2">{icon}</div>
            <div className={`font-heading text-2xl font-extrabold ${color}`}>{value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            <div className="text-xs text-gray-400">{sub}</div>
          </div>
        ))}
      </div>
      <div className="glass-card p-6">
        <h3 className="font-heading text-sm font-bold text-gray-900 mb-4">Weight & Body Fat Trend (8 Weeks)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={progressData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
            <Line type="monotone" dataKey="weight" stroke="#10B981" strokeWidth={2.5} dot={{ fill: '#10B981', r: 3 }} name="Weight (kg)" />
            <Line type="monotone" dataKey="bodyFat" stroke="#38BDF8" strokeWidth={2} strokeDasharray="4 2" dot={{ fill: '#38BDF8', r: 3 }} name="Body Fat %" />
            <Line type="monotone" dataKey="muscle" stroke="#F59E0B" strokeWidth={2} strokeDasharray="4 2" dot={{ fill: '#F59E0B', r: 3 }} name="Muscle Mass (kg)" />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-3 justify-center flex-wrap">
          {[['#10B981', 'Weight'], ['#38BDF8', 'Body Fat %'], ['#F59E0B', 'Muscle Mass']].map(([c, l]) => (
            <div key={l} className="flex items-center gap-1.5 text-xs text-gray-500">
              <div className="w-3 h-1.5 rounded-full" style={{ background: c }} />{l}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Achievements Panel ─────────────────────────────────────────
function AchievementsPanel() {
  return (
    <div className="space-y-5">
      <h2 className="font-heading text-xl font-bold text-gray-900">Achievements</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map(({ emoji, name, desc, unlocked }) => (
          <motion.div key={name} whileHover={unlocked ? { scale: 1.03 } : {}}
            className={`glass-card p-5 text-center relative ${!unlocked ? 'opacity-50 grayscale' : ''}`}>
            {unlocked && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
            <div className="text-3xl md:text-4xl mb-3">{emoji}</div>
            <div className="font-heading text-xs md:text-sm font-bold text-gray-900">{name}</div>
            <div className="text-xs text-gray-500 mt-1 hidden sm:block">{desc}</div>
            <div className={`text-xs font-bold mt-2 ${unlocked ? 'text-emerald-600' : 'text-gray-400'}`}>
              {unlocked ? '✅ Unlocked' : '🔒 Locked'}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-heading text-sm font-bold text-gray-900">Overall Progress</span>
          <span className="text-sm font-bold gradient-text-emerald">3 / 6 unlocked</span>
        </div>
        <div className="h-2.5 rounded-full bg-gray-100">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: '50%' }} />
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
export default function Dashboard() {
  const [activePanel, setActivePanel] = useState('overview')
  const [sideCollapsed, setSideCollapsed] = useState(false)
  const [mobileDrawer, setMobileDrawer] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(s => s.auth?.user)
  const gymData = useSelector(s => s.gymData)

  const handleLogout = () => {
    dispatch(logout())
    toast.success('See you soon! Keep going! 💪')
    navigate('/')
  }

  const handleNav = (id) => {
    setActivePanel(id)
    setMobileDrawer(false)
  }

  const [showScanner, setShowScanner] = useState(false)
  const [scanning, setScanning] = useState(false)
  const scannerRef = useRef(null)

  useEffect(() => {
    if (showScanner) {
      // Create scanner instance when DOM element is mounted
      const html5Qrcode = new Html5Qrcode("member-reader");
      scannerRef.current = html5Qrcode;

      const qrCodeSuccessCallback = async (decodedText) => {
        try {
          const payload = JSON.parse(decodedText);
          if (payload.gymCheckIn) {
            if (payload.expires && payload.expires < Date.now()) {
              toast.error("QR Code expired! Please scan the live QR code at the counter.");
              return;
            }
            // Stop scanning first
            if (html5Qrcode.isScanning) {
              await html5Qrcode.stop();
            }
            setScanning(false);
            setShowScanner(false);

            // Call API
            const toastId = toast.loading("Marking attendance...");
            const res = await attendanceAPI.qrCheckin();
            if (res.data.success) {
              toast.success("Attendance marked successfully! 🏋️", { id: toastId });
              // Refresh user auth/attendance info
              dispatch(checkAuth());
            } else {
              toast.error(res.data.message || "Failed to mark attendance", { id: toastId });
            }
          } else {
            toast.error("Invalid Gym QR Code");
          }
        } catch (err) {
          toast.error("Failed to read QR Code structure");
        }
      };

      const config = { fps: 10, qrbox: { width: 220, height: 220 } };

      html5Qrcode.start(
        { facingMode: "environment" },
        config,
        qrCodeSuccessCallback,
        (errorMessage) => {
          // Silent failure
        }
      )
      .then(() => setScanning(true))
      .catch((err) => {
        console.error("Camera start failed", err);
        toast.error("Camera access failed. Check permissions.");
        setShowScanner(false);
      });
    }

    return () => {
      if (scannerRef.current) {
        if (scannerRef.current.isScanning) {
          scannerRef.current.stop()
            .then(() => {
              console.log("Scanner stopped");
            })
            .catch(err => console.error("Error stopping scanner", err));
        }
      }
    };
  }, [showScanner, dispatch]);

  const panels = {
    overview:     <OverviewPanel user={user} gymData={gymData} onScanClick={() => setShowScanner(true)} />,
    membership:   <MembershipPanel user={user} gymData={gymData} dispatch={dispatch} />,
    classes:      <ClassesPanel gymData={gymData} dispatch={dispatch} />,
    trainers:     <TrainersPanel gymData={gymData} />,
    workouts:     <WorkoutsPanel />,
    nutrition:    <NutritionPanel />,
    progress:     <ProgressPanel />,
    achievements: <AchievementsPanel />,
  }

  // Mobile bottom nav — 5 main items
  const bottomNav = [
    { id: 'overview',    icon: LayoutDashboard, label: 'Home' },
    { id: 'classes',     icon: BookOpen,         label: 'Classes' },
    { id: 'membership',  icon: CreditCard,        label: 'Plan' },
    { id: 'progress',    icon: TrendingUp,        label: 'Progress' },
    { id: 'achievements',icon: Trophy,            label: 'Awards' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* ── DESKTOP Sidebar ─────────────────────────────── */}
      <aside className={`hidden md:flex ${sideCollapsed ? 'w-16' : 'w-60'} flex-shrink-0 bg-white border-r border-gray-100 flex-col transition-all duration-300 fixed top-0 bottom-0 left-0 z-50 shadow-[2px_0_20px_rgba(0,0,0,0.04)]`}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          {!sideCollapsed && (
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                <Dumbbell size={15} className="text-white" />
              </div>
              <span className="font-heading text-sm font-bold gradient-text-emerald">FitElite Pro</span>
            </Link>
          )}
          <button onClick={() => setSideCollapsed(!sideCollapsed)}
            className={`p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all ${sideCollapsed ? 'mx-auto' : ''}`}>
            <BarChart3 size={16} className={`transition-transform ${sideCollapsed ? 'rotate-90' : ''}`} />
          </button>
        </div>

        <nav className="flex-1 py-4 px-2 overflow-y-auto">
          {sideNav.map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => setActivePanel(id)} id={`dash-nav-${id}`}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium transition-all ${activePanel === id ? 'bg-emerald-50 text-emerald-700' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
              title={sideCollapsed ? label : ''}>
              <Icon size={17} className={`flex-shrink-0 ${activePanel === id ? 'text-emerald-600' : ''}`} />
              {!sideCollapsed && <span>{label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-100">
          {!sideCollapsed && user && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-lg flex-shrink-0">{user.avatar || '💪'}</div>
              <div className="flex-1 min-w-0">
                <div className="font-heading text-xs font-bold text-gray-900 truncate">{user.name}</div>
                <div className="text-[10px] text-emerald-600 font-semibold">{user.plan}</div>
              </div>
            </div>
          )}
          <button onClick={handleLogout} id="dashboard-logout"
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all ${sideCollapsed ? 'justify-center' : ''}`}>
            <LogOut size={16} className="flex-shrink-0" />
            {!sideCollapsed && 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* ── MOBILE Drawer ───────────────────────────────── */}
      <AnimatePresence>
        {mobileDrawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileDrawer(false)}
            />
            <motion.aside
              initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-white z-50 flex flex-col shadow-2xl md:hidden">

              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileDrawer(false)}>
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Dumbbell size={16} className="text-white" />
                  </div>
                  <span className="font-heading text-base font-bold gradient-text-emerald">FitElite Pro</span>
                </Link>
                <button onClick={() => setMobileDrawer(false)}
                  className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all">
                  <X size={18} />
                </button>
              </div>

              {user && (
                <div className="mx-4 mt-4 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center text-xl">{user.avatar || '💪'}</div>
                    <div>
                      <div className="font-heading text-sm font-bold text-gray-900">{user.name}</div>
                      <div className="text-xs text-emerald-600 font-semibold">{user.plan} Plan</div>
                    </div>
                  </div>
                </div>
              )}

              <nav className="flex-1 py-4 px-3 overflow-y-auto">
                {sideNav.map(({ id, icon: Icon, label }) => (
                  <button key={id} onClick={() => handleNav(id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1.5 text-sm font-semibold transition-all ${activePanel === id ? 'bg-emerald-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
                    <Icon size={18} className="flex-shrink-0" />
                    <span>{label}</span>
                    {activePanel === id && <ChevronRight size={14} className="ml-auto" />}
                  </button>
                ))}
              </nav>

              <div className="p-4 border-t border-gray-100">
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all">
                  <LogOut size={18} /> Sign Out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN CONTENT ────────────────────────────────── */}
      <main className={`flex-1 ${sideCollapsed ? 'md:ml-16' : 'md:ml-60'} transition-all duration-300 min-w-0`}>

        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100 px-4 md:px-6 py-3.5 flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-3">
            {/* Hamburger — mobile only */}
            <button onClick={() => setMobileDrawer(true)}
              className="md:hidden p-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all">
              <BarChart3 size={18} />
            </button>
            <div>
              <h1 className="font-heading text-sm md:text-base font-bold text-gray-900">
                {sideNav.find(n => n.id === activePanel)?.label || activePanel}
              </h1>
              <p className="text-xs text-gray-400 hidden sm:block">
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors relative" id="notifications-btn">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500" />
            </button>
            <Link to="/" className="hidden sm:flex btn-glass text-xs py-2 px-4 gap-1.5">
              ← Back to Site
            </Link>
          </div>
        </header>

        <div className="p-5 lg:p-7">
          <AnimatePresence mode="wait">
            <motion.div key={activePanel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {panels[activePanel]}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* ── QR SCANNER MODAL ───────────────────────────────── */}
      <AnimatePresence>
        {showScanner && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[1000] flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-gray-100 flex flex-col"
              >
                {/* Header */}
                <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <QrCode size={18} />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-gray-900">Scan Gym QR Code</h3>
                      <p className="text-[10px] text-gray-400">Position the QR code inside the frame</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowScanner(false)}
                    className="p-1.5 rounded-lg bg-gray-200/50 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Scanner Frame */}
                <div className="p-6 flex flex-col items-center justify-center bg-white relative">
                  <div className="relative w-72 h-72 rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-inner bg-black flex items-center justify-center">
                    {/* QR Code Reader Target Area */}
                    <div id="member-reader" className="w-full h-full object-cover"></div>

                    {/* Scanner laser animation */}
                    {scanning && (
                      <div className="absolute inset-x-0 h-0.5 bg-red-500 shadow-[0_0_8px_#ef4444] animate-scan-line top-0 z-10" />
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Please show the live QR code generated at the gym counter to your camera.
                  </p>
                </div>

                {/* Status or footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-gray-600">Camera Active</span>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes scanLine {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
        .animate-scan-line {
          animation: scanLine 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
