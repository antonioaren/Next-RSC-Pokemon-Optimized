import { createDeferred } from "@/lib/deferred-generator";
import { PokemonItems } from "@/types/pokemon.types";
import { PokemonMenu } from "@/components/pokemons/pokemonMenu";

export default async function Home() {
	const deferred = createDeferred<PokemonItems>();

	return (
		<>
			<PokemonMenu deferred={deferred} />
		</>
	);
}
 