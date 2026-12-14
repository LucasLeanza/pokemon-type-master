import { formatName, formatPokedexNumber } from '../utils/format'
import './EvolutionChain.css'

const METHOD_LABELS = {
  stone: 'Piedra',
  trade: 'Intercambio',
  friendship: 'Amistad',
}

// Texto corto de cómo se llega a esta evolución desde la anterior
function getMethodText(method, level) {
  if (method === 'level') {
    return level ? `Nv. ${level}` : 'Subir nivel'
  }
  return METHOD_LABELS[method] ?? 'Especial'
}

/**
 * Cadena evolutiva completa.
 * Cada etapa es un array porque puede haber ramas (ej. Eevee).
 */
function EvolutionChain({ evolutions, onSelectPokemon }) {
  const stages = evolutions?.fullChain ?? []

  if (stages.length <= 1) {
    return <p className="evolution__empty">Este Pokémon no evoluciona.</p>
  }

  return (
    <ol className="evolution">
      {stages.map((stage, stageIndex) => (
        <li key={stageIndex} className="evolution__stage">
          {stageIndex > 0 && (
            <svg className="evolution__arrow" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}

          <ul className="evolution__members">
            {stage.map((pokemon) => {
              const isCurrent = pokemon.isCurrentPokemon

              const content = (
                <>
                  <img src={pokemon.sprite} alt="" width="48" height="48" className="evo-card__sprite" />
                  <span className="evo-card__text">
                    <span className="evo-card__number">
                      {formatPokedexNumber(pokemon.pokedexNumber)}
                      {isCurrent && ' · actual'}
                    </span>
                    <span className="evo-card__name">{formatName(pokemon.name)}</span>
                    {stageIndex > 0 && (
                      <span className="evo-card__method">
                        {getMethodText(pokemon.method, pokemon.level)}
                      </span>
                    )}
                  </span>
                </>
              )

              return (
                <li key={pokemon.pokedexNumber}>
                  {isCurrent ? (
                    <div className="evo-card evo-card--current" aria-current="true">
                      {content}
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="evo-card"
                      onClick={() => onSelectPokemon(pokemon.name)}
                    >
                      {content}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </li>
      ))}
    </ol>
  )
}

export default EvolutionChain