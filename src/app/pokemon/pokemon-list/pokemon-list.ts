import { Component, computed, inject, signal } from '@angular/core';
import { PokemonService } from '../../pokemon.service';
import { Pokemon } from '../../pokemon.model';
import { DatePipe } from '@angular/common';
import { PokemonBorder } from '../../pokemon-border';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pokemon-list',
  imports: [DatePipe, PokemonBorder, RouterLink],
  templateUrl: './pokemon-list.html',
  styles: `
  .pokemon-card { cursor: pointer; }
`,
})
export class PokemonList {
  readonly #pokemonService = inject(PokemonService);

  pokemonList = toSignal(this.#pokemonService.getPokemonList(), { initialValue: [] });

  readonly searchTerm = signal('');

  readonly pokemonListFiltered = computed(() => {
    const searchTerm = this.searchTerm();
    const pokemonList = this.pokemonList();

    return pokemonList.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
    );
  });

  readonly loading = computed(()=>this.pokemonList().length === 0)

  size(pokemon: Pokemon) {
    if (pokemon.life <= 15) {
      return 'Petit';
    }
    if (pokemon.life >= 25) {
      return 'Grand';
    }
    return 'Moyen';
  }
}
