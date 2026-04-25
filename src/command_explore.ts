import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    throw new Error("you must provide a location name");
  }

  const name = args[0];
  console.log(`Exploring ${name}...`)
  const location = await state.pokeAPI.fetchLocation(name);
  console.log("Found Pokemon:")
  for (const result of location.pokemon_encounters) {
    console.log(` - ${result.pokemon.name}`);
  }
}