import { useEffect, useState } from 'react'

function PokemonApplication() {
  const [pokemonList, setPokemonList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemonList()
  }, [])

  return (
    <main className="app-shell">
      <h1>Pokémons</h1>
      {loading && <p>Loading Pokémon...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && (
        <p>{pokemonList.length} Pokémon loaded.</p>
      )}
    </main>
  )
}

export default PokemonApplication