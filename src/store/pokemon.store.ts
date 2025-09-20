import { PokemonResponse } from "@/types/pokemon.types";
import { create } from "zustand";

interface PokemonStore {
	pokemonResponse: PokemonResponse;
	setPokemonsResponse: (pokemonResponse: PokemonResponse) => void;
}

export const usePokemonStore = create<PokemonStore>((set) => ({
	pokemonResponse: {
		count: 0,
		next: "",
		previous: "",
		results: [],
	},
	setPokemonsResponse: (pokemonResponse) => set({ pokemonResponse }),
}));