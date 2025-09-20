import { PokemonResponse } from "@/types/pokemon.types";


const usePokemons = async ({ url }: { url: string }): Promise<PokemonResponse> => {
  const response = await fetch(url);
  const responseData: PokemonResponse = await response.json();
  return responseData;
};

export { 
  usePokemons,
}