export interface Pokemon {
  id: number;
  name: string;
  picture: string;
  life: number;
  damage: number;
  types: [string, string?, string?];
  created: Date;
}

export function getPokemonColor(type: string): string {
      switch (type) {
      case 'Feu':
        return '#EF5350';
      case 'Eau':
        return '#42A5F5';
      case 'Plante':
        return '#66BB6A';
      case 'Electrik':
        return '#F4FF81';
      case 'Insecte':
        return '#8D6E63';
      case 'Vol':
        return '#90CAF9';
      case 'Fée':
        return '#F8BBD0';
      default:
        return '#303030';  
    }
}

export const POKEMON_RULES = {
  NAME_PATTERN: /^[a-zA-Zéè]*$/,
  MIN_LIFE: 10,
  MAX_LIFE: 30,
  MIN_DAMAGE: 1,
  MAX_DAMAGE: 10,
  MAX_NAME:20,
  MIN_NAME: 3,
  HIGH_LIFE: 25,
  LOW_LIFE: 15,
  MAX_TYPES:3,
  MIN_TYPES:1
} as const;

export type PokemonList = Pokemon[];