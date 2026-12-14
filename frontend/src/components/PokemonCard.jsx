import { useState } from "react";
import TypeChip from "./TypeChip";
import { formatName, formatPokedexNumber } from "../utils/format";
import './PokemonCard.css'

/**
 * Ficha principal: sprite, nombre, tipos y datos físicos
 */
function PokemonCard({ pokemon }) {
  const [showShiny, setShowShiny] = useState(false)

  const name = formatName(pokemon.name)
  const hasShiny = Boolean(pokemon.spriteShiny)
  const sprite = showShiny && hasShiny ? pokemon.spriteShiny : pokemon.sprite

  return (
    <div className="pokemon-card">
      <div className="pokemon-card__top">
        <span className="pokemon-card__number">
          {formatPokedexNumber(pokemon.pokedexNumber)}
        </span>

        {hasShiny && (
          <button
            type="button"
            className="pokemon-card__shiny"
            aria-pressed={showShiny}
            onClick={() => setShowShiny((prev) => !prev)}
          >
            {showShiny ? 'Ver normal' : 'Ver shiny'}
          </button>
        )}
      </div>

      <div className="pokemon-card__sprite">
        <img 
          src={sprite} 
          alt={showShiny ? `${name} shiny` : name}
          width="96"
          height="96" 
        />
      </div>

      <h1 className="pokemon-card__name">{name}</h1>

      <div className="pokemon-card__types">
        {pokemon.types.map((type) => (
          <TypeChip key={type} type={type}/>
        ))}
      </div>

      <dl className="pokemon-card__facts">
        <div>
          <dt>Altura</dt>
          <dd>{pokemon.height / 10} m</dd>
        </div>
        <div>
          <dt>Peso</dt>
          <dd>{pokemon.weight / 10} kg</dd>
        </div>
      </dl>
    </div>
  )
}

export default PokemonCard