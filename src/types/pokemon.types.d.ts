type PokemonResponse = {
	count: number;
	next: string;
	previous: string;
	results: {
		name: string;
		url: string;
	}[];
};

type PokemonItems = PokemonResponse["results"];

export type { PokemonResponse, PokemonItems };
