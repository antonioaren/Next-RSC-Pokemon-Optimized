import { Deferred } from "@/lib/deferred-generator";
import { PokemonItems } from "@/types/pokemon.types";
import { Suspense } from "react";
import { PokemonsList } from "./pokemonsList";
import { PokemonTotal } from "./pokemonTotal";

export function PokemonMenu({
	deferred,
}: {
	deferred: Deferred<PokemonItems>;
}) {
	const apiOriginUrl = "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0";
  return (
		<>
			<PokemonTotal deferred={deferred} />
			<div className="pt-4">
				<Suspense fallback={<div>Loading...</div>}>
					<PokemonsList url={apiOriginUrl} deferred={deferred} />
				</Suspense>
			</div>
		</>
  );
}
