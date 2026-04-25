import { Cache } from "./pokecache.js"

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval: number) {
    this.cache = new Cache(10000);
  }

  closeCache() {
    this.cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;

    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      return cached;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const locations: ShallowLocations = await response.json();
      this.cache.add(url, locations)
      return locations;
    } catch (e) {
      throw new Error(`Error fetching locations: ${(e as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const location: Location = await response.json();
      this.cache.add(url, location)
      return location;
    } catch (e) {
      throw new Error(
        `Error fetching location '${locationName}': ${(e as Error).message}`,
      );
    }
  }

  async fetchPokemon(pokemonName: string): Promise<PokemonEntry> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const cached = this.cache.get<PokemonEntry>(url);
    if (cached) {
      return cached;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const pokemon: PokemonEntry = await response.json();
      this.cache.add(url, pokemon)
      return pokemon;
    } catch (e) {
      throw new Error(
        `Error fetching location '${pokemonName}': ${(e as Error).message}`,
      );
    }
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: Result[]
};

interface Result {
  name: string
  url: string
}

export type Location = {
  encounter_method_rates: EncounterMethodRate[]
  game_index: number
  id: number
  location: LocationInfo
  name: string
  names: Name[]
  pokemon_encounters: PokemonEncounter[]
};

interface EncounterMethodRate {
  encounter_method: EncounterMethod
  version_details: VersionDetail[]
}

interface EncounterMethod {
  name: string
  url: string
}

interface VersionDetail {
  rate: number
  version: Version
}

interface Version {
  name: string
  url: string
}

interface LocationInfo {
  name: string
  url: string
}

interface Name {
  language: Language
  name: string
}

interface Language {
  name: string
  url: string
}

interface PokemonEncounter {
  pokemon: Pokemon
  version_details: VersionDetail2[]
}

interface Pokemon {
  name: string
  url: string
}

interface VersionDetail2 {
  encounter_details: EncounterDetail[]
  max_chance: number
  version: Version2
}

interface EncounterDetail {
  chance: number
  condition_values: any[]
  max_level: number
  method: Method
  min_level: number
}

interface Method {
  name: string
  url: string
}

interface Version2 {
  name: string
  url: string
}

export type PokemonEntry = {
  abilities: Ability[]
  base_experience: number
  cries: Cries
  forms: Form[]
  game_indices: Index[]
  height: number
  held_items: any[]
  id: number
  is_default: boolean
  location_area_encounters: string
  moves: Mfe[]
  name: string
  order: number
  past_abilities: PastAbility[]
  past_stats: PastStat[]
  past_types: any[]
  species: Species
  sprites: Sprites
  stats: Stat3[]
  types: Type[]
  weight: number
}

interface Ability {
  ability: Ability2
  is_hidden: boolean
  slot: number
}

interface Ability2 {
  name: string
  url: string
}

interface Cries {
  latest: string
  legacy: string
}

interface Form {
  name: string
  url: string
}

interface Index {
  game_index: number
  version: Version
}

interface Version {
  name: string
  url: string
}

interface Mfe {
  move: Move
  version_group_details: VersionGroupDetail[]
}

interface Move {
  name: string
  url: string
}

interface VersionGroupDetail {
  level_learned_at: number
  move_learn_method: MoveLearnMethod
  order?: number
  version_group: VersionGroup
}

interface MoveLearnMethod {
  name: string
  url: string
}

interface VersionGroup {
  name: string
  url: string
}

interface PastAbility {
  abilities: Ability3[]
  generation: Generation
}

interface Ability3 {
  ability: any
  is_hidden: boolean
  slot: number
}

interface Generation {
  name: string
  url: string
}

interface PastStat {
  generation: Generation2
  stats: Stat[]
}

interface Generation2 {
  name: string
  url: string
}

interface Stat {
  base_stat: number
  effort: number
  stat: Stat2
}

interface Stat2 {
  name: string
  url: string
}

interface Species {
  name: string
  url: string
}

interface Sprites {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
  other: Other
  versions: Versions
}

interface Other {
  dream_world: DreamWorld
  home: Home
  "official-artwork": OfficialArtwork
  showdown: Showdown
}

interface DreamWorld {
  front_default: string
  front_female: any
}

interface Home {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface OfficialArtwork {
  front_default: string
  front_shiny: string
}

interface Showdown {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface Versions {
  "generation-i": GenerationI
  "generation-ii": GenerationIi
  "generation-iii": GenerationIii
  "generation-iv": GenerationIv
  "generation-ix": GenerationIx
  "generation-v": GenerationV
  "generation-vi": GenerationVi
  "generation-vii": GenerationVii
  "generation-viii": GenerationViii
}

interface GenerationI {
  "red-blue": RedBlue
  yellow: Yellow
}

interface RedBlue {
  back_default: string
  back_gray: string
  back_transparent: string
  front_default: string
  front_gray: string
  front_transparent: string
}

interface Yellow {
  back_default: string
  back_gray: string
  back_transparent: string
  front_default: string
  front_gray: string
  front_transparent: string
}

interface GenerationIi {
  crystal: Crystal
  gold: Gold
  silver: Silver
}

interface Crystal {
  back_default: string
  back_shiny: string
  back_shiny_transparent: string
  back_transparent: string
  front_default: string
  front_shiny: string
  front_shiny_transparent: string
  front_transparent: string
}

interface Gold {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
  front_transparent: string
}

interface Silver {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
  front_transparent: string
}

interface GenerationIii {
  emerald: Emerald
  "firered-leafgreen": FireredLeafgreen
  "ruby-sapphire": RubySapphire
}

interface Emerald {
  front_default: string
  front_shiny: string
}

interface FireredLeafgreen {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

interface RubySapphire {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

interface GenerationIv {
  "diamond-pearl": DiamondPearl
  "heartgold-soulsilver": HeartgoldSoulsilver
  platinum: Platinum
}

interface DiamondPearl {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface HeartgoldSoulsilver {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface Platinum {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface GenerationIx {
  "scarlet-violet": ScarletViolet
}

interface ScarletViolet {
  front_default: string
  front_female: any
}

interface GenerationV {
  "black-white": BlackWhite
}

interface BlackWhite {
  animated: Animated
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface Animated {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface GenerationVi {
  "omegaruby-alphasapphire": OmegarubyAlphasapphire
  "x-y": XY
}

interface OmegarubyAlphasapphire {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface XY {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface GenerationVii {
  icons: Icons
  "ultra-sun-ultra-moon": UltraSunUltraMoon
}

interface Icons {
  front_default: string
  front_female: any
}

interface UltraSunUltraMoon {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

interface GenerationViii {
  "brilliant-diamond-shining-pearl": BrilliantDiamondShiningPearl
  icons: Icons2
}

interface BrilliantDiamondShiningPearl {
  front_default: string
  front_female: any
}

interface Icons2 {
  front_default: string
  front_female: any
}

interface Stat3 {
  base_stat: number
  effort: number
  stat: Stat4
}

interface Stat4 {
  name: string
  url: string
}

interface Type {
  slot: number
  type: Type2
}

interface Type2 {
  name: string
  url: string
}