import { Component, computed, inject, signal } from '@angular/core';
import { PokemonService } from '../../pokemon.service';
import { Pokemon } from '../../pokemon.model';
import { DatePipe } from '@angular/common';
import { PokemonBorder } from '../../pokemon-border';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pokemon-list',
  imports: [DatePipe, PokemonBorder, RouterLink],
  templateUrl: './pokemon-list.html',
  styles: ``
})
export class PokemonList {
  readonly #pokemonService = inject(PokemonService);

  pokemonList = this.#pokemonService.getPokemonList();

  readonly searchTerm = signal('');

  readonly pokemonListFiltered = computed(()=>{
    const searchTerm = this.searchTerm();
    const pokemonList = this.pokemonList();

    return pokemonList.filter(pokemon => pokemon.name.toLowerCase().includes(searchTerm.toLowerCase().trim()));
  })

  incrementLife(pokemon: Pokemon) {
    const index = this.pokemonList().findIndex(p => p.id === pokemon.id);
    if (index !== -1) {
      pokemon.life++;
    }
  }

  decrementLife(pokemon: Pokemon) {
    const index = this.pokemonList().findIndex(p => p.id === pokemon.id);
    if (index !== -1) {
      pokemon.life--;
    }
  }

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
