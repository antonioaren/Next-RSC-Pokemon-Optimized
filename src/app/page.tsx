import { Suspense } from "react";
import { PokemonList } from "@/components/pokemonList";
import { usePokemons } from "@/hooks/use-pokemons";
import {
	createDeferred,
	type Deferred,
	type DeferredChunk,
} from "@/lib/deferred";

const apiOriginUrl = "https://pokeapi.co/api/v2/pokemon?limit=5&offset=0";

type PokemonItem = { name: string; url: string };

export default async function Home() {
	const deferred = createDeferred<PokemonItem[]>();
	return (
		<>
			<h1 className="text-2xl font-bold pb-4">List of pokemons</h1>
			<Total deferred={deferred} />
			<Suspense fallback={<div>Loading...</div>}>
				<PokemonsComponent url={apiOriginUrl} deferred={deferred} />
			</Suspense>
		</>
	);
}

export async function Total({
	deferred,
}: {
	deferred: Deferred<PokemonItem[]>;
}) {
	return (
		<div className="text-2xl font-bold pb-4">
			<TotalStream gen={deferred.generator()} count={0} />
		</div>
	);
}

async function TotalStream({
	gen,
	count,
}: {
	gen: AsyncGenerator<DeferredChunk<PokemonItem[]>, void, unknown>;
	count: number;
}) {
	const iter = await gen.next();
	const chunk: DeferredChunk<PokemonItem[]> = iter.value ?? {
		values: [],
		done: true,
	};
	const nextCount = count + (chunk.values?.length ?? 0);

	if (chunk.done) {
		return <span>Total: {nextCount}</span>;
	}

	return (
		<Suspense fallback={<span>Total: {nextCount}</span>}>
			<TotalStream gen={gen} count={nextCount} />
		</Suspense>
	);
}

export async function PokemonsComponent({
	url,
	deferred,
}: {
	url: string;
	deferred: Deferred<PokemonItem[]>;
}) {
	const data = await usePokemons({ url });
	// Empuja la página actual al generador para que Total se actualice.
	deferred.next({ values: data.results, done: !data.next });
	return (
		<>
			<PokemonList pokemons={data.results} />
			{data.next && (
				<Suspense fallback={<div>Loading...</div>}>
					<PokemonsComponent url={data.next} deferred={deferred} />
				</Suspense>
			)}
		</>
	);
}
