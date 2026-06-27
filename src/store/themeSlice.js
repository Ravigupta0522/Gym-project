import { createSlice } from '@reduxjs/toolkit'

// localStorage से saved theme पढ़ो
const savedTheme = localStorage.getItem('fitEliteTheme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

const initialState = {
  isDark: savedTheme ? savedTheme === 'dark' : prefersDark,
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark
      localStorage.setItem('fitEliteTheme', state.isDark ? 'dark' : 'light')
    },
    setTheme: (state, action) => {
      state.isDark = action.payload
      localStorage.setItem('fitEliteTheme', action.payload ? 'dark' : 'light')
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer
