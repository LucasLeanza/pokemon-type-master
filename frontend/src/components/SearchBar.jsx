import { useState, useEffect, useRef, useId } from "react";
import { searchPokemon, getPokemonDetails } from '../services/pokemonService'
import { formatName, formatPokedexNumber } from "../utils/format";
import './SearchBar.css'

/**
 * Buscador con autocompletado
 * Se puede usar con mouse o teclado
 */

function SearchBar({onSelectPokemon}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const justSelectedRef = useRef(false)
  const inputRef = useRef(null)
  const listboxId = useId()

  //Busqueda con debounce: espera 300ms despues de la ultima tecla
  useEffect(() => {
    if(justSelectedRef.current) {
      justSelectedRef.current = false
      return
    }

    if(searchTerm.length < 2) {
      setSuggestions([])
      setIsOpen(false)
      return
    }

    const timeoutId = setTimeout(async () => {
      try {
        setIsLoading(true)
        setError(null)
        const results = await searchPokemon(searchTerm)
        setSuggestions(results)
        setActiveIndex(-1)
        setIsOpen(true)
      } catch {
        setSuggestions([])
        setError('No se pudo buscar. Revisa tu conexión e intenta de nuevo.')
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  //Atajo Ctrl K (Cmd K en Mac) para enfocar la searchbar desde cualquier lado

  useEffect(() => {
    const handleShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const selectPokemon = async (pokemonName) => {
    justSelectedRef.current = true
    setSearchTerm(formatName(pokemonName))
    setIsOpen(false)
    setSuggestions([])
    setActiveIndex(-1)

    try {
      setIsLoading(true)
      setError(null)
      const pokemonDetails = await getPokemonDetails(pokemonName)
      onSelectPokemon(pokemonDetails)
    } catch {
      setError('No se pudo cargar el Pokémon. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      return
    }

    if (!isOpen || suggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % suggestions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const chosen = suggestions[activeIndex] ?? suggestions[0]
      selectPokemon(chosen.name)
    }
  }

  const showNoResults = isOpen && !isLoading && suggestions.length === 0 && searchTerm.length >= 2


  return (
    <div className="search">
      <label htmlFor={`${listboxId}-input`} className="visually-hidden">
        Buscar Pokémon
      </label>

      <div className="search__field">
        <svg className="search__icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <input
          ref={inputRef}
          id={`${listboxId}-input`} 
          type="text"
          className="search__input"
          placeholder="Buscar Pokémon..."
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
        />

        {isLoading ? (
          <span className="search__spinner" role="status" aria-label="Buscando"/>
        ) : (
          <kbd className="search__shortcut">Ctrl K</kbd>
        )}
      </div>

      {isOpen && suggestions.length > 0 && (
        <ul id={listboxId} role="listbox" className="search__list">
          {suggestions.map((pokemon, index) => (
            <li
              key={pokemon.pokedexNumber}
              id={`${listboxId}-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              className="search__option"
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => selectPokemon(pokemon.name)}
            >
              <img src={pokemon.sprite} alt="" width="40" height="40" className="search__sprite"/>
              <span className="search__number">{formatPokedexNumber(pokemon.pokedexNumber)}</span>
              <span className="search__name">{formatName(pokemon.name)}</span>
            </li>
          ))}
        </ul>
      )}

      {showNoResults && (
        <p className="search__message">No se encontraron Pokémon con "{searchTerm}"</p>
      )}

      {error && (
        <p className="search__message search__message--error" role="alert">
          {error}
        </p> 
      )}
    </div>
  )
}

export default SearchBar