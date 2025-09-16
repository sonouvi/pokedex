import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { PokemonList } from './pokemon/pokemon-list/pokemon-list';
import { PokemonProfile } from './pokemon/pokemon-profile/pokemon-profile';
import { PageNotFound } from './page-not-found/page-not-found';
import { PokemonEdit } from './pokemon/pokemon-edit/pokemon-edit';

const routes: Routes = [
  {
    path: 'pokemon/edit/:id',
    component: PokemonEdit,
    title: "Edition d'un Pokémon"
  },
  {
    path: 'pokemons',
    component: PokemonList,
    title: 'Pokedex'
  },
  {
    path: 'pokemon/:id',
    component: PokemonProfile,
    title: 'Pokémon'
  },
  {
    path: '',
    redirectTo: '/pokemons',
    pathMatch: 'full',
  },
  {
    path: '**',
    component: PageNotFound,
    title: 'Page Not Found'
  },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes)
  ]
};
