function Pokemon({ pokemon }) {
  const types = pokemon.types.map((type) => type.type.name).join(', ')
  const displayName =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)

  return (
    <article className="pokemon-card">
      <h2>{displayName}</h2>
      {pokemon.sprites.front_default && (
        <img
          src={pokemon.sprites.front_default}
          alt={displayName}
          width="200"
          height="200"
        />
      )}
      <p><strong>Type:</strong> {types}</p>
      <p><strong>Weight:</strong> {pokemon.weight / 10} kg</p>
      <p><strong>Height:</strong> {pokemon.height / 10} m</p>
    </article>
  )
}

export default Pokemon