import './App.css'
import { useState } from 'react'
import PokemonApplication from './PokemonApplication'

function App() {
  const [started, setStarted] = useState(false)

  if (started) {
    return <PokemonApplication />
  }

  return (
    <main className="app-shell landing-page">
      <section className="welcome-panel">
        <p className="eyebrow">151 Pokémon to explore</p>
        <h1>Discover Pokémon</h1>
        <p className="intro">
          Explore the original 151 Pokémon with their stats, abilities and types.
        </p>
        <button
          className="button button-primary"
          type="button"
          onClick={() => setStarted(true)}
        >
          Start Pokémon App
        </button>
      </section>
    </main>
  )
}

export default App
