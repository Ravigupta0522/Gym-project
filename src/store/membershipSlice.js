import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  selectedPlan: null,
  billingCycle: 'monthly',
  plans: {
    monthly: [
      { id: 'basic', name: 'Warrior', price: 1999, popular: false },
      { id: 'pro', name: 'Champion', price: 3499, popular: true },
      { id: 'elite', name: 'Elite', price: 5999, popular: false },
    ],
    quarterly: [
      { id: 'basic', name: 'Warrior', price: 4999, popular: false },
      { id: 'pro', name: 'Champion', price: 8999, popular: true },
      { id: 'elite', name: 'Elite', price: 14999, popular: false },
    ],
    halfyearly: [
      { id: 'basic', name: 'Warrior', price: 8999, popular: false },
      { id: 'pro', name: 'Champion', price: 15999, popular: true },
      { id: 'elite', name: 'Elite', price: 26999, popular: false },
    ],
    yearly: [
      { id: 'basic', name: 'Warrior', price: 15999, popular: false },
      { id: 'pro', name: 'Champion', price: 27999, popular: true },
      { id: 'elite', name: 'Elite', price: 47999, popular: false },
    ],
  }
}

const membershipSlice = createSlice({
  name: 'membership',
  initialState,
  reducers: {
    selectPlan: (state, action) => {
      state.selectedPlan = action.payload
    },
    setBillingCycle: (state, action) => {
      state.billingCycle = action.payload
    },
  },
})

export const { selectPlan, setBillingCycle } = membershipSlice.actions
export default membershipSlice.reducer
