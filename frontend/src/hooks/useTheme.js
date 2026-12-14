import { useContext } from 'react'
import { ThemeContext } from '../contexts/themeContext'

// Hook para leer el tema desde cualquier componente
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider')
  }
  return context
}