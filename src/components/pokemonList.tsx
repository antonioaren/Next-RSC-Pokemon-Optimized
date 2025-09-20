export const PokemonList = ({ pokemons }: { pokemons: { name: string, url: string }[] }) => {
	return (
		<div>
			{pokemons.map((pokemon) => (
				<div key={pokemon.url}>{pokemon.name}</div>
			))}
		</div>
	);
};