import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Download, Leaf } from 'lucide-react'
import toast from 'react-hot-toast'
import PageWrapper from '../components/PageWrapper'

const plans = [
  {
    id: 'fatloss',
    emoji: '🔥',
    name: 'Fat Loss Protocol',
    tag: 'Fat Loss',
    tagColor: 'bg-red-50 text-red-600 border-red-200',
    gradient: 'from-red-500 to-orange-500',
    calories: '1,600–1,800',
    protein: '160–180g',
    carbs: '120–150g',
    fat: '50–60g',
    meals: 5,
    desc: 'Strategic caloric deficit with high protein to maximize fat burning while preserving lean muscle mass.',
    foods: ['Chicken breast, fish, eggs', 'Sweet potato, brown rice, oats', 'Avocado, olive oil, nuts', 'Vegetables — unlimited', 'Greek yogurt, cottage cheese'],
    avoid: ['Processed foods, white bread', 'Sugary drinks and alcohol', 'High-calorie condiments'],
    sample: [
      { time: '7:00 AM', meal: 'Oats + whey protein + blueberries', cal: 380 },
      { time: '10:00 AM', meal: 'Boiled eggs + almonds', cal: 280 },
      { time: '1:00 PM', meal: 'Grilled chicken + brown rice + salad', cal: 520 },
      { time: '4:00 PM', meal: 'Greek yogurt + banana', cal: 220 },
      { time: '7:30 PM', meal: 'Salmon + sweet potato + steamed broccoli', cal: 480 },
    ]
  },
  {
    id: 'muscle',
    emoji: '💪',
    name: 'Muscle Gain Plan',
    tag: 'Muscle Gain',
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    gradient: 'from-emerald-500 to-teal-500',
    calories: '2,800–3,200',
    protein: '220–250g',
    carbs: '350–400g',
    fat: '70–80g',
    meals: 6,
    desc: 'Clean caloric surplus optimized for lean muscle hypertrophy with strategic nutrient timing around workouts.',
    foods: ['Chicken, beef, turkey, salmon', 'Pasta, rice, potatoes, bread', 'Whole eggs, peanut butter', 'Fruits, vegetables', 'Mass gainer (post-workout)'],
    avoid: ['Junk food bulk strategies', 'Excessive saturated fats', 'Alcohol (anti-anabolic)'],
    sample: [
      { time: '7:00 AM', meal: 'Oats (100g) + 3 eggs + 1 banana', cal: 680 },
      { time: '10:00 AM', meal: 'Mass gainer shake + peanut butter', cal: 620 },
      { time: '1:00 PM', meal: 'Rice (200g) + chicken (200g) + veggies', cal: 780 },
      { time: '4:00 PM (Pre-WO)', meal: 'Banana + whey protein', cal: 340 },
      { time: '7:00 PM (Post-WO)', meal: 'Chicken + pasta + salad', cal: 720 },
      { time: '10:00 PM', meal: 'Casein protein + almonds', cal: 320 },
    ]
  },
  {
    id: 'keto',
    emoji: '🥑',
    name: 'Ketogenic Plan',
    tag: 'Keto',
    tagColor: 'bg-amber-50 text-amber-700 border-amber-200',
    gradient: 'from-amber-500 to-yellow-500',
    calories: '1,800–2,000',
    protein: '150–170g',
    carbs: '20–30g',
    fat: '130–150g',
    meals: 4,
    desc: 'High-fat, very low-carb approach that shifts your body into fat-burning ketosis for rapid fat adaptation and energy.',
    foods: ['Fatty fish, beef, chicken thighs', 'Avocado, olive oil, butter, ghee', 'Cheese, heavy cream', 'Nuts and seeds', 'Non-starchy vegetables'],
    avoid: ['All grains and bread', 'Sugar, fruits (except berries)', 'Root vegetables, legumes'],
    sample: [
      { time: '8:00 AM', meal: 'Bulletproof coffee + scrambled eggs', cal: 480 },
      { time: '1:00 PM', meal: 'Salmon fillet + avocado + salad', cal: 680 },
      { time: '4:00 PM', meal: 'Nuts + cheese cubes', cal: 320 },
      { time: '7:30 PM', meal: 'Steak + asparagus + butter sauce', cal: 620 },
    ]
  },
  {
    id: 'veg',
    emoji: '🌿',
    name: 'Plant-Based Plan',
    tag: 'Vegetarian',
    tagColor: 'bg-green-50 text-green-700 border-green-200',
    gradient: 'from-green-500 to-emerald-500',
    calories: '2,000–2,400',
    protein: '140–160g',
    carbs: '260–300g',
    fat: '65–75g',
    meals: 5,
    desc: 'Comprehensive vegan nutrition with strategically selected plant proteins to hit all amino acid requirements.',
    foods: ['Tofu, tempeh, seitan, lentils', 'Quinoa, chickpeas, black beans', 'Hemp seeds, chia seeds, nutritional yeast', 'All vegetables and fruits', 'Plant-based protein powder'],
    avoid: ['Processed vegan junk food', 'Refined carbs and sugar', 'Low-protein meals'],
    sample: [
      { time: '7:00 AM', meal: 'Overnight oats + plant protein + berries', cal: 520 },
      { time: '11:00 AM', meal: 'Tofu scramble + whole grain toast', cal: 440 },
      { time: '2:00 PM', meal: 'Lentil curry + brown rice + spinach', cal: 620 },
      { time: '5:00 PM', meal: 'Hummus + veggies + hemp seeds', cal: 280 },
      { time: '8:00 PM', meal: 'Tempeh stir-fry + quinoa', cal: 580 },
    ]
  },
]

export default function DietPlans() {
  const [active, setActive] = useState(null)
  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Nutrition</div>
            <h1 className="display-lg text-gray-900 mb-5">Precision <span className="gradient-text">Diet Plans</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">Crafted by certified sports nutritionists. Click any plan to see full daily meal schedule.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-soft section-padding" id="diet-list">
        <div className="container-xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {plans.map(({ id, emoji, name, tag, tagColor, gradient, calories, protein, carbs, fat }) => (
              <motion.button key={id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className={`glass-card p-6 text-left transition-all hover:shadow-premium ${active === id ? 'ring-2 ring-emerald-400' : ''}`}
                onClick={() => setActive(active === id ? null : id)} id={`diet-plan-${id}`}
              >
                <div className="text-4xl mb-3">{emoji}</div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagColor}`}>{tag}</span>
                <h3 className="font-heading text-base font-bold text-gray-900 mt-3 mb-4">{name}</h3>
                <div className="space-y-2">
                  {[['Calories', calories, '#6B7280'], ['Protein', protein, '#10B981'], ['Carbs', carbs, '#38BDF8'], ['Fat', fat, '#F59E0B']].map(([l, v, c]) => (
                    <div key={l} className="flex justify-between text-xs">
                      <span className="text-gray-400">{l}</span>
                      <span className="font-semibold" style={{ color: c }}>{v}</span>
                    </div>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {active && (() => {
              const plan = plans.find(p => p.id === active)
              if (!plan) return null
              return (
                <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="glass-card p-8 shadow-premium">
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`text-3xl`}>{plan.emoji}</div>
                        <div>
                          <h2 className="font-heading text-xl font-bold gradient-text-emerald">{plan.name}</h2>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${plan.tagColor}`}>{plan.tag}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mb-6">{plan.desc}</p>
                      <div className="mb-4">
                        <div className="font-heading text-sm font-bold text-gray-900 mb-2 flex items-center gap-2"><Leaf size={14} className="text-emerald-500" />Best Foods</div>
                        <ul className="space-y-1">{plan.foods.map(f => <li key={f} className="text-xs text-gray-600 flex items-center gap-2"><CheckCircle2 size={11} className="text-emerald-500" />{f}</li>)}</ul>
                      </div>
                      <div>
                        <div className="font-heading text-sm font-bold text-gray-900 mb-2">Avoid</div>
                        <ul className="space-y-1">{plan.avoid.map(f => <li key={f} className="text-xs text-gray-500">✗ {f}</li>)}</ul>
                      </div>
                    </div>
                    <div>
                      <div className="font-heading text-sm font-bold text-gray-900 mb-4">Sample Daily Meal Plan ({plan.meals} meals)</div>
                      <div className="space-y-3">
                        {plan.sample.map(({ time, meal, cal }) => (
                          <div key={time} className="flex items-start gap-3 glass rounded-xl p-3">
                            <div className="text-xs font-bold text-emerald-600 w-16 flex-shrink-0">{time}</div>
                            <div className="flex-1 text-xs text-gray-700">{meal}</div>
                            <div className="text-xs font-semibold text-gray-500 flex-shrink-0">{cal} kcal</div>
                          </div>
                        ))}
                      </div>
                      <button onClick={() => toast.success(`${plan.name} PDF downloaded! 🥗 Check Downloads.`)}
                        className="btn-primary w-full text-sm py-3 mt-5" id={`download-diet-${active}`}>
                        <Download size={14} /> Download Full PDF Plan
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })()}
          </AnimatePresence>
        </div>
      </section>
    </PageWrapper>
  )
}
