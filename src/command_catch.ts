import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a Pokemon name");
  }

  const name = args[0];
  console.log(`Throwing a Pokeball at ${name}...`);
  const pokemon = await state.pokeAPI.fetchPokemon(name);
  const targetRate = 30;
  const catchAttempt = Math.floor(Math.random() * pokemon.base_experience);
  if (catchAttempt < targetRate) {
    console.log(`${name} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.pokedex[name] = pokemon;
  } else {
    console.log(`${name} escaped!`);
  }
}