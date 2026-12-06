import { useEffect, useState } from 'react'
import Pokemon from './Pokemon'

function PokemonApplication() {
  const [pokemonList, setPokemonList] = useState([])
  const [selectedPokemon, setSelectedPokemon] = useState('')
  const [pokemonData, setPokemonData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [pokemonLoading, setPokemonLoading] = useState(false)
  const [pokemonError, setPokemonError] = useState('')

  useEffect(() => {
    async function fetchPokemonList() {
      try {
        const response = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=151',
        )

        if (!response.ok) {
          throw new Error('Could not fetch the Pokémon list.')
        }

        const data = await response.json()
        setPokemonList(data.results)
        setSelectedPokemon(data.results[0]?.name ?? '')
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemonList()
  }, [])

  async function fetchSelectedPokemon(event) {
    event.preventDefault()
    setPokemonLoading(true)
    setPokemonError('')

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${selectedPokemon}`,
      )

      if (!response.ok) {
        throw new Error('Could not fetch the selected Pokémon.')
      }

      const data = await response.json()
      setPokemonData(data)
    } catch (requestError) {
      setPokemonData(null)
      setPokemonError(requestError.message)
    } finally {
      setPokemonLoading(false)
    }
  }

  return (
    <main className="app-shell pokemon-app-page">
      <h1>Pokémons</h1>
      {loading && <p>Loading Pokémon...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && (
        <>
          <p className="pokemon-count">{pokemonList.length} Pokémon loaded.</p>
          <form className="pokemon-selector" onSubmit={fetchSelectedPokemon}>
            <label htmlFor="pokemon-select">Choose a Pokémon</label>
            <select
              id="pokemon-select"
              value={selectedPokemon}
              onChange={(event) => setSelectedPokemon(event.target.value)}
            >
              {pokemonList.map((pokemon) => (
                <option key={pokemon.name} value={pokemon.name}>
                  {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                </option>
              ))}
            </select>
            <button className="button button-primary" type="submit">
              Fetch Pokémon
            </button>
          </form>
          {pokemonLoading && <p>Loading Pokémon details...</p>}
          {pokemonError && <p role="alert">{pokemonError}</p>}
          {pokemonData && <Pokemon pokemon={pokemonData} />}
        </>
      )}
    </main>
  )
}

export default PokemonApplication