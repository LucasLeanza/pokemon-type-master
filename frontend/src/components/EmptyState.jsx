import Panel from './Panel'
import { formatName } from '../utils/format'
import './EmptyState.css'


//Elegidos para mostrar casos interesantes
//tipo doble, evolución ramificada, inmunidades, x4

const SUGGESTED = ['charizard', 'eevee', 'gengar', 'gyarados', 'lucario']

/**
 * Pantalla inicial, antes de buscar un Pokémon
 */

function EmptyState({ onSelectPokemon }) {
  return (
    <Panel className='empty-state'>
      <h1 className="empty-state__title">Busca un Pokémon</h1>

      <p className="empty-state__text">
        Escribí un nombre en el buscador, o apreta Ctrl K, para ver sus debilidades, resistencias, estadísticas y evoluciones.
      </p>

      <div className="empty-state__suggestions">
        <span className="empty-state__label">Probá con</span>
        <ul className="empty-state__list">
          {SUGGESTED.map((name) => (
            <li key={name}>
              <button
                type='button'
                className='empty-state__option'
                onClick={() => onSelectPokemon(name)}
              >
                {formatName(name)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}

export default EmptyState