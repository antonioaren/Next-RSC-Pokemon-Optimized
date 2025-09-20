import { usePokemons } from "@/hooks/use-pokemons";
import { Suspense } from "react";
import { Deferred } from "@/lib/deferred-generator";
import { PokemonItems } from "@/types/pokemon.types";

export async function PokemonsList({
	url,
	deferred,
}: {
	url: string;
	deferred: Deferred<PokemonItems>;
}) {
	const { results, next } = await usePokemons({ url });
	deferred.next({ values: results, done: !next });
	return (
		<>
		<div>
			{results.map((pokemon) => (
				<div key={pokemon.url}>{pokemon.name}</div>
			))}
		</div>
			{next && (
				<Suspense fallback={<div>Loading...</div>}>
					<PokemonsList url={next} deferred={deferred} />
				</Suspense>
			)}
		</>
	);
}