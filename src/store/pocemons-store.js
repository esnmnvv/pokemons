import { useQuery } from "@tanstack/react-query";
import { mainApi } from "../api/axios";

export const usePocemonsQuery = () => {
  return useQuery({
    queryKey: ["pocemons"],
    queryFn: async () => {
      const { data } = await mainApi.get("pokemon/");

      const pokemons = await Promise.all(
        data.results.map(async (pokemon) => {
          const { data: pokemonData } = await mainApi.get(pokemon.url);

          return {
            name: pokemon.name,
            image: pokemonData.sprites.other["official-artwork"].front_default,
          };
        }),
      );

      return pokemons;
    },
  });
};
