import { createContext, useContext, useMemo, useReducer } from 'react'

const ThemeManagerContext = createContext(null)

const initialState = {
  mode: 'claro',
}

function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_MODE':
      return {
        ...state,
        mode: state.mode === 'claro' ? 'oscuro' : 'claro',
      }
    default:
      return state
  }
}

export function ThemeManagerProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState)

  const value = useMemo(
    () => ({
      mode: state.mode,
      toggleMode: () => dispatch({ type: 'TOGGLE_MODE' }),
    }),
    [state.mode],
  )

  return (
    <ThemeManagerContext.Provider value={value}>
      {children}
    </ThemeManagerContext.Provider>
  )
}

export function useThemeManager() {
  const context = useContext(ThemeManagerContext)

  if (!context) {
    throw new Error('useThemeManager debe usarse dentro de ThemeManagerProvider')
  }

  return context
}
