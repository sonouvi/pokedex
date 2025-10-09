import { Component, inject, signal } from '@angular/core';
import { PokemonService } from '../../pokemon.service';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {getPokemonColor, Pokemon, POKEMON_RULES } from '../../pokemon.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pokemon-add',
  imports: [ReactiveFormsModule],
  templateUrl: './pokemon-add.html',
  styles: ``
})
export class PokemonAdd {
  readonly pokemonService = inject(PokemonService)
  readonly router = inject(Router);
  readonly POKEMON_RULES = signal(POKEMON_RULES).asReadonly();
  readonly addPokemonForm = new FormGroup({
    name: new FormControl('', [
      Validators.required, 
      Validators.minLength(POKEMON_RULES.MIN_NAME), 
      Validators.maxLength(POKEMON_RULES.MAX_NAME), 
      Validators.pattern(POKEMON_RULES.NAME_PATTERN)
    ]),
    life: new FormControl(10),
    damage: new FormControl(1),
    picture: new FormControl('', Validators.required),
    types: new FormArray([new FormControl('Normal')], [Validators.required, Validators.maxLength(POKEMON_RULES.MAX_TYPES)])
  });

  get pokemonPicture(): FormControl {
    return this.addPokemonForm.get('picture') as FormControl;
  }

  get pokemonName(): FormControl {
    return this.addPokemonForm.get('name') as FormControl
  }

    get pokemonDamage(): FormControl {
    return this.addPokemonForm.get('damage') as FormControl
  }

    get pokemonLife(): FormControl {
    return this.addPokemonForm.get('life') as FormControl
  }

  get pokemonTypeList(): FormArray {
    return this.addPokemonForm.get('types') as FormArray;
  }

  getPokemonColor(type: string) {
    return getPokemonColor(type);
  }

    incrementLife(){
    const newValue = this.pokemonLife.value + 1;
    this.pokemonLife.setValue(newValue);
  }

    decrementLife(){
    const newValue = this.pokemonLife.value - 1;
    this.pokemonLife.setValue(newValue);
  }

    incrementDamage(){
    const newValue = this.pokemonDamage.value + 1;
    this.pokemonDamage.setValue(newValue);
  }

    decrementDamage(){
    const newValue = this.pokemonDamage.value - 1;
    this.pokemonDamage.setValue(newValue);
  }

  onSubmit(){
    Object.values(this.addPokemonForm.controls).forEach((control) => control.markAllAsDirty());

    if (this.addPokemonForm.invalid) {
      return;
    }

    const newPokemon: Omit<Pokemon, 'id'> = {
      name: this.pokemonName.value,
      life: this.pokemonLife.value,
      damage: this.pokemonDamage.value,
      picture: this.pokemonPicture.value,
      types: this.pokemonTypeList.controls.map(control => control.value) as [string, string, string],
      created: new Date()
    };

    this.pokemonService.addPokemon(newPokemon).subscribe((pokemonAdded)=>{
      this.router.navigate(['/pokemons', pokemonAdded.id]);
    })
  }

    isPokemonTypeSelected(type: string) {
    return !!this.pokemonTypeList.controls.find(
      (control) => control.value === type
    );
  }

    onPokemonTypeChange(type: string, isChecked: boolean) {
    if (isChecked) {
      // Add control
      const control = new FormControl(type);
      this.pokemonTypeList.push(control);
    } else {
      // Remove control
      const index = this.pokemonTypeList.controls
        .map((control) => control.value)
        .indexOf(type);
      this.pokemonTypeList.removeAt(index);
    }
  }


}
