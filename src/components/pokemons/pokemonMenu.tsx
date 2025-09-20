import { Deferred } from "@/lib/deferred-generator";
import { PokemonItems } from "@/types/pokemon.types";
import { Suspense } from "react";
import { PokemonsList } from "./pokemonsList";
import { PokemonTotal } from "./pokemonTotal";

export function PokemonMenu({
	url,
	deferred,
}: {
	url: string;
	deferred: Deferred<PokemonItems>;
}) {
	return (
		<>
			<PokemonTotal deferred={deferred} />
			<div className="pt-4">
				<Suspense fallback={<div>Loading...</div>}>
					<PokemonsList url={url} deferred={deferred} />
				</Suspense>
			</div>
		</>
	);
}
