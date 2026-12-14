import EvolutionChain from "./EvolutionChain";
import "./PokemonProfile.css";
import { getTypeColor } from "../utils/types";
import Panel from "./Panel";
import PokemonCard from "./PokemonCard";
import BaseStats from "./BaseStats";
import TypeMatchups from "./TypeMatchups";
import EmptyState from "./EmptyState";

/**
 * Componente que muestra el perfil completo de un pokémon
 *
 * Props:
 * - pokemon: objeto con todos los datos del pokémon
 */

function PokemonProfile({ pokemon, onSelectPokemon }) {
  //Si no hay pokemon seleccionado, mostrar mensaje
  if (!pokemon) {
    return <EmptyState onSelectPokemon={onSelectPokemon} />
  }
  // ============================================
  // RENDERIZADO
  // ============================================

  return (
    <div 
      className="profile-grid" 
      style={{ '--pokemon-color': getTypeColor(pokemon.types[0]) }}
    >
      <Panel className="profile-grid__card">
        <PokemonCard key={pokemon.pokedexNumber} pokemon={pokemon} />
      </Panel>

      <Panel title="Efectividad de tipos" className="profile-grid__matchups">
        <TypeMatchups matchups={pokemon.defensiveMatchups ?? []}/>
      </Panel>

      <Panel
        title="Estadísticas base"
        className="profile-grid__stats"
        actions={
          <span className="stats-total">
            Total <strong>{pokemon.totalStats}</strong>
          </span>
        }
      >
        <BaseStats
          stats={pokemon.stats}
          accentColor={getTypeColor(pokemon.types[0])}
        />
      </Panel>

      <Panel title="Cadena evolutiva" className="profile-grid__evolution">
        <EvolutionChain
          evolutions={pokemon.evolutions}
          onSelectPokemon={onSelectPokemon}
        />
      </Panel>
    </div>
  );
}

export default PokemonProfile;
