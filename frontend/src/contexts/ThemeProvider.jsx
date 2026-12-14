import { useState, useEffect } from 'react'
import { ThemeContext } from './themeContext'

/**
 * Provee el tema (claro u oscuro) a toda la aplicación
 * y lo guarda en localStorage para que persista.
 */
export function ThemeProvider({ children }) {
  
    //Estado del tema: 'Light' o 'Dark'
    const [theme, setTheme] = useState(() => {
      // Si el usuario ya eligió un tema, se usa ese
      const savedTheme = localStorage.getItem('pokemon-theme')
      if(savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme
      }
  
      // Si no, se respeta la preferencia del SO del user
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
      return prefersLight ? 'light' : 'dark'
    })
  
    //Efecto para aplicar el tema al documento y guardarlo
    useEffect(() => {
      // Pone data-theme="dark" o "light" en el html
      document.documentElement.dataset.theme = theme
      localStorage.setItem('pokemon-theme', theme)
    }, [theme])
  
    //Funcion para alternar entre claro y oscuro
    const toggleTheme = () => {
      setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
    }
  
    return(
      <ThemeContext.Provider value={{ theme, toggleTheme}}>
        {children}
      </ThemeContext.Provider>
    )
}