import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import PokemonProfile from "./components/PokemonProfile";
import { getPokemonDetails } from "./services/pokemonService";
import "./App.css";

/**
 * Componente principal de la aplicación
 *
 * ¿Qué hace?
 * - Mantiene el estado del pokémon seleccionado
 * - Renderiza el SearchBar y el PokemonProfile
 * - Pasa datos entre componentes
 */

function App() {
  // ============================================
  // ESTADO
  // ============================================

  //Pokemon actualmente seleccionado (null al inicio)
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  /**
   * Se ejecuta cuando el usuario selecciona un pokémon en el SearchBar
   * @param {Object} pokemon Datos completos del pokémon
   */

  const handleSelectPokemon = (pokemon) => {
    console.log("Pokémon seleccionado:", pokemon);
    setSelectedPokemon(pokemon);
  };

  const handleSelectPokemonByName = async (pokemonName) => {
    try {
      const pokemon = await getPokemonDetails(pokemonName);
      setSelectedPokemon(pokemon);
      // Scroll suave hacia arriba
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Error cargando pokémon:", error);
    }
  };
  return (
    <div className="app">
      <Header>
        <SearchBar onSelectPokemon={handleSelectPokemon} />
      </Header>

      <main className="app-main">
        <PokemonProfile
          pokemon={selectedPokemon}
          onSelectPokemon={handleSelectPokemonByName}
        />
      </main>

      <footer className="app-footer">
        <p>
          Datos de{" "}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noopener noreferrer"
          >
            PokéAPI
          </a>
        </p>
        <p>Hecho por Lucas Leanza</p>
      </footer>
    </div>
  );
}

export default App;
