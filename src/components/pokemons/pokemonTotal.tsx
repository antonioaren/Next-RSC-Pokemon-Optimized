import { PokemonItems } from "@/types/pokemon.types";
import { GeneratorComponent } from "../generator";
import { Deferred } from "@/lib/deferred-generator";

const TotalComponent = ({ total }: { total: number }) => {
	return <span className="text-2xl font-bold pb-4">Total: {total}</span>;
};

export const PokemonTotal = GeneratorComponent(async function* ({
	deferred,
}: {
	deferred: Deferred<PokemonItems>;
}) {
	const iterator = deferred.generator();
	let total = 0;
	for await (const chunk of iterator) {
		total += chunk.values?.length ?? 0;
		yield <TotalComponent total={total} />;
	}
	return <TotalComponent total={total} />;
});