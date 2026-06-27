import { configureStore } from '@reduxjs/toolkit'
import themeReducer from './themeSlice'
import membershipReducer from './membershipSlice'
import authReducer from './authSlice'
import gymDataReducer from './gymDataSlice'

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    membership: membershipReducer,
    auth: authReducer,
    gymData: gymDataReducer,
  },
})

export default store
