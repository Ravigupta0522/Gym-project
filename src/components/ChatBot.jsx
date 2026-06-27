import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react'

const quickReplies = ['Membership plans?', 'Class timings?', 'Free trial?', 'Trainer booking?']

const botResponses = {
  'membership plans?': '💳 We offer Monthly (₹1,999), Quarterly (₹4,999), Half-Yearly (₹8,499), and Annual (₹14,999) plans. All plans include full gym access. Annual plan saves 38%! Check /membership for full details.',
  'class timings?': '🕐 Classes run 6 AM – 9 PM daily. Yoga 6 AM, CrossFit 7 AM & 6 PM, Zumba 5 PM & 7 PM, Strength 8 AM & 7 PM. Visit /classes for the full timetable!',
  'free trial?': '🎉 Yes! We offer a 7-day free trial for new members — no credit card required. Visit /membership to get started immediately.',
  'trainer booking?': '👨‍💼 Book a free 30-min consultation with any of our 85+ certified trainers. Visit /trainers, click on any trainer, and hit "Book Consultation".',
  'default': '👋 Hi! I\'m your FitElite Pro assistant. Ask me about memberships, classes, trainers, or programs. Or visit /contact to speak with our team directly!'
}

function getBotResponse(msg) {
  const lower = msg.toLowerCase().trim()
  for (const [key, val] of Object.entries(botResponses)) {
    if (key !== 'default' && lower.includes(key.replace('?', ''))) return val
  }
  if (lower.includes('hello') || lower.includes('hi')) return '👋 Hello! Welcome to FitElite Pro. How can I help you today?'
  if (lower.includes('price') || lower.includes('cost') || lower.includes('fee')) return botResponses['membership plans?']
  if (lower.includes('class') || lower.includes('yoga') || lower.includes('zumba')) return botResponses['class timings?']
  if (lower.includes('trainer') || lower.includes('coach')) return botResponses['trainer booking?']
  return botResponses['default']
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hi! I\'m your FitElite Pro assistant. How can I help you today?', time: new Date() }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = async (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(m => [...m, { from: 'user', text: msg, time: new Date() }])
    setTyping(true)
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600))
    setTyping(false)
    setMessages(m => [...m, { from: 'bot', text: getBotResponse(msg), time: new Date() }])
  }

  const formatTime = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <>
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed bottom-24 right-4 sm:right-6 w-80 sm:w-96 z-[800] glass-strong rounded-3xl overflow-hidden shadow-premium-lg border border-white/90"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-heading text-sm font-bold">FitElite Assistant</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                    <span className="text-white/80 text-xs">Always online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-gray-50/80">
              {messages.map((m, i) => (
                <div key={i} className={`flex items-end gap-2 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                    m.from === 'bot' ? 'bg-gradient-to-br from-emerald-500 to-teal-500' : 'bg-gray-200'
                  }`}>
                    {m.from === 'bot' ? <Bot size={12} className="text-white" /> : <User size={12} className="text-gray-600" />}
                  </div>
                  <div className={`max-w-[78%] ${m.from === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
                    <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.from === 'bot'
                        ? 'bg-white text-gray-700 shadow-card rounded-bl-sm'
                        : 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-br-sm'
                    }`}>
                      {m.text}
                    </div>
                    <span className="text-xs text-gray-400">{formatTime(m.time)}</span>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Bot size={12} className="text-white" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-card flex gap-1.5">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-3 py-2 bg-white/80 border-t border-gray-100 flex gap-1.5 overflow-x-auto">
              {quickReplies.map(q => (
                <button key={q} onClick={() => sendMessage(q)}
                  className="whitespace-nowrap text-xs px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200 hover:bg-emerald-100 transition-colors flex-shrink-0"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-3 py-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask anything..."
                className="flex-1 text-sm px-3.5 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
                id="chatbot-input"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim()}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white disabled:opacity-40 transition-opacity hover:shadow-emerald"
                id="chatbot-send"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-4 sm:right-6 z-[800] w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-emerald-lg hover:shadow-[0_20px_60px_rgba(16,185,129,0.5)] transition-all"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        id="chatbot-toggle"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }}>
              <Minimize2 size={22} className="text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }}>
              <MessageCircle size={24} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Pulse ring */}
        {!open && <span className="absolute inset-0 rounded-2xl border-2 border-emerald-400 animate-ping opacity-30" />}
      </motion.button>
    </>
  )
}
