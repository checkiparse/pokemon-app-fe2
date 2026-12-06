function Pokemon({ pokemon }) {
  const types = pokemon.types
    .map((type) => {
      const typeName = type.type.name
      return typeName.charAt(0).toUpperCase() + typeName.slice(1)
    })
    .join(', ')
  const displayName =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
  const image =
    pokemon.sprites.other?.['official-artwork']?.front_default ??
    pokemon.sprites.front_default

  return (
    <article className="pokemon-card">
      <h2>{displayName}</h2>
      {image && (
        <img
          src={image}
          alt={displayName}
          width="200"
          height="200"
        />
      )}
      <dl className="pokemon-details">
        <div>
          <dt>Type</dt>
          <dd>{types}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{pokemon.weight / 10} kg</dd>
        </div>
        <div>
          <dt>Height</dt>
          <dd>{pokemon.height / 10} m</dd>
        </div>
      </dl>
    </article>
  )
}

export default Pokemon