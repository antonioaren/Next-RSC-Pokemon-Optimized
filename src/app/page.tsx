import { createDeferred } from "@/lib/deferred-generator";
import { PokemonItems } from "@/types/pokemon.types";
import { PokemonMenu } from "@/components/pokemons/pokemonMenu";

export default async function Home() {
	const apiOriginUrl = "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0";
	const deferred = createDeferred<PokemonItems>();

	return (
		<>
			<PokemonMenu url={apiOriginUrl} deferred={deferred} />
		</>
	);
}
 