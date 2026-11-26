const BASE_URL = 'https://pokeapi.co/api/v2';

export interface PokemonSummary {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonMoveRef {
  name: string;
  url: string;
}

export interface PokemonDetail extends PokemonSummary {
  height: number;
  weight: number;
  abilities: string[];
  stats: PokemonStat[];
  moves: PokemonMoveRef[];
}

export interface MoveDetail {
  name: string;
  type: string;
  power: number | null;
  accuracy: number | null;
  pp: number | null;
  damageClass: string;
  effect: string;
}

export const POKEMON_TYPES = [
  'all',
  'fire',
  'water',
  'grass',
  'electric',
  'psychic',
  'ice',
  'dragon',
  'dark',
  'fairy',
  'normal',
  'fighting',
  'flying',
  'poison',
  'ground',
  'rock',
  'bug',
  'ghost',
  'steel',
];

export const TYPE_COLORS: Record<string, string> = {
  fire: '#F08030',
  water: '#6890F0',
  grass: '#78C850',
  electric: '#F8D030',
  psychic: '#F85888',
  ice: '#98D8D8',
  dragon: '#7038F8',
  dark: '#705848',
  fairy: '#EE99AC',
  normal: '#A8A878',
  fighting: '#C03028',
  flying: '#A890F0',
  poison: '#A040A0',
  ground: '#E0C068',
  rock: '#B8A038',
  bug: '#A8B820',
  ghost: '#705898',
  steel: '#B8B8D0',
};

function getArtworkUrl(data: any): string {
  return (
    data.sprites?.other?.['official-artwork']?.front_default ||
    data.sprites?.front_default ||
    ''
  );
}

function mapPokemonDetail(data: any): PokemonDetail {
  return {
    id: data.id,
    name: data.name,
    image: getArtworkUrl(data),
    types: data.types.map((t: any) => t.type.name),
    height: data.height / 10,
    weight: data.weight / 10,
    abilities: data.abilities.map((a: any) => a.ability.name),
    stats: data.stats.map((s: any) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    moves: data.moves.slice(0, 20).map((m: any) => ({
      name: m.move.name,
      url: m.move.url,
    })),
  };
}

export async function fetchPokemonList(limit = 30, offset = 0): Promise<PokemonDetail[]> {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) {
    throw new Error('Falha ao carregar lista de Pokémon');
  }
  const data = await response.json();
  const details = await Promise.all(
    data.results.map(async (item: { url: string }) => {
      const res = await fetch(item.url);
      const detailData = await res.json();
      return mapPokemonDetail(detailData);
    })
  );
  return details;
}

export async function fetchPokemonByNameOrId(query: string): Promise<PokemonDetail> {
  const cleanQuery = query.trim().toLowerCase();
  const response = await fetch(`${BASE_URL}/pokemon/${cleanQuery}`);
  if (!response.ok) {
    throw new Error('Pokémon não encontrado');
  }
  const data = await response.json();
  return mapPokemonDetail(data);
}

export async function fetchPokemonByType(type: string, limit = 30): Promise<PokemonDetail[]> {
  const response = await fetch(`${BASE_URL}/type/${type.toLowerCase()}`);
  if (!response.ok) {
    throw new Error('Falha ao filtrar por tipo');
  }
  const data = await response.json();
  const entries = data.pokemon.slice(0, limit);
  const details = await Promise.all(
    entries.map(async (entry: { pokemon: { url: string } }) => {
      const res = await fetch(entry.pokemon.url);
      const detailData = await res.json();
      return mapPokemonDetail(detailData);
    })
  );
  return details;
}

export async function fetchMoveDetail(url: string): Promise<MoveDetail> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Falha ao carregar golpe');
  }
  const data = await response.json();
  const englishEffect = data.effect_entries?.find(
    (entry: any) => entry.language.name === 'en'
  );
  return {
    name: data.name,
    type: data.type?.name || 'normal',
    power: data.power,
    accuracy: data.accuracy,
    pp: data.pp,
    damageClass: data.damage_class?.name || 'status',
    effect: englishEffect?.short_effect || 'No description available.',
  };
}