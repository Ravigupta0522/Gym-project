import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { plansAPI, trainersAPI, classesAPI, authAPI } from '../services/api'
import { toast } from 'react-hot-toast'

// ── Async Thunks ────────────────────────────────────────────────
export const fetchGymData = createAsyncThunk(
  'gymData/fetchGymData',
  async (_, { rejectWithValue }) => {
    try {
      const [plansRes, trainersRes, classesRes] = await Promise.all([
        plansAPI.getAll(),
        trainersAPI.getAll(),
        classesAPI.getAll(),
      ]);

      return {
        plans: plansRes.data.success ? plansRes.data.data : [],
        trainers: trainersRes.data.success ? trainersRes.data.data : [],
        classes: classesRes.data.success ? classesRes.data.data : [],
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch gym data');
    }
  }
);

export const bookClassBackend = createAsyncThunk(
  'gymData/bookClass',
  async (classId, { rejectWithValue }) => {
    try {
      const response = await classesAPI.book(classId);
      if (response.data.success) {
        toast.success('Class booked successfully!');
        return { classId, classData: response.data.data };
      }
      return rejectWithValue(response.data.message || 'Booking failed');
    } catch (error) {
      const msg = error.response?.data?.message || 'Booking failed';
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const cancelClassBackend = createAsyncThunk(
  'gymData/cancelClass',
  async (classId, { rejectWithValue }) => {
    try {
      const response = await classesAPI.cancel(classId);
      if (response.data.success) {
        toast.success('Booking cancelled successfully.');
        return { classId, classData: response.data.data };
      }
      return rejectWithValue(response.data.message || 'Cancellation failed');
    } catch (error) {
      const msg = error.response?.data?.message || 'Cancellation failed';
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  membershipPlans: [
    {
      id: 'PL001', name: 'Basic', price: 1999, duration: '1 Month',
      features: ['Gym Access', 'Locker Room', 'Basic Equipment'],
      popular: false, color: '#0EA5E9'
    },
    {
      id: 'PL002', name: 'Premium', price: 4999, duration: '1 Month',
      features: ['All Basic Features', 'Group Classes', 'Personal Trainer (2/week)', 'Nutrition Guide', 'Steam Room'],
      popular: true, color: '#10B981'
    },
    {
      id: 'PL003', name: 'Elite', price: 8999, duration: '1 Month',
      features: ['All Premium Features', 'Unlimited PT Sessions', 'Diet Planning', 'Priority Booking', 'Guest Passes (2)', 'Spa Access'],
      popular: false, color: '#8B5CF6'
    },
    {
      id: 'PL004', name: 'Annual Basic', price: 18999, duration: '12 Months',
      features: ['Gym Access', 'Locker Room', 'Basic Equipment', '2 Months Free'],
      popular: false, color: '#F59E0B'
    },
  ],
  trainers: [],
  classes: [],
  bookedClasses: [],
  userMembership: null,
  attendance: {
    present: 0,
    total: 30,
    streak: 0,
    lastVisit: '',
  },
  loading: false,
  error: null,
}

const gymDataSlice = createSlice({
  name: 'gymData',
  initialState,
  reducers: {
    // Local mutations for admin UI fallbacks
    addPlan: (state, action) => { state.membershipPlans.push(action.payload) },
    updatePlan: (state, action) => {
      const i = state.membershipPlans.findIndex(p => p._id === action.payload._id || p.id === action.payload.id)
      if (i !== -1) state.membershipPlans[i] = action.payload
    },
    deletePlan: (state, action) => {
      state.membershipPlans = state.membershipPlans.filter(p => p._id !== action.payload && p.id !== action.payload)
    },
    addTrainer: (state, action) => { state.trainers.push(action.payload) },
    updateTrainer: (state, action) => {
      const i = state.trainers.findIndex(t => t._id === action.payload._id || t.id === action.payload.id)
      if (i !== -1) state.trainers[i] = action.payload
    },
    deleteTrainer: (state, action) => {
      state.trainers = state.trainers.filter(t => t._id !== action.payload && t.id !== action.payload)
    },
    setUserMembership: (state, action) => { state.userMembership = action.payload },
    setUserAttendance: (state, action) => { state.attendance = action.payload },
  },
  extraReducers: (builder) => {
    builder
      // Fetch gym data
      .addCase(fetchGymData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGymData.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.plans.length > 0) state.membershipPlans = action.payload.plans;
        state.trainers = action.payload.trainers;
        state.classes = action.payload.classes;
      })
      .addCase(fetchGymData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Book class
      .addCase(bookClassBackend.fulfilled, (state, action) => {
        const { classId, classData } = action.payload;
        if (!state.bookedClasses.includes(classId)) {
          state.bookedClasses.push(classId);
        }
        const i = state.classes.findIndex(c => c._id === classId);
        if (i !== -1) state.classes[i] = classData;
      })
      // Cancel class booking
      .addCase(cancelClassBackend.fulfilled, (state, action) => {
        const { classId, classData } = action.payload;
        state.bookedClasses = state.bookedClasses.filter(id => id !== classId);
        const i = state.classes.findIndex(c => c._id === classId);
        if (i !== -1) state.classes[i] = classData;
      });
  },
})

export const {
  addPlan, updatePlan, deletePlan,
  addTrainer, updateTrainer, deleteTrainer,
  setUserMembership, setUserAttendance
} = gymDataSlice.actions

export const bookClass = bookClassBackend;
export const cancelBooking = cancelClassBackend;

export default gymDataSlice.reducer
