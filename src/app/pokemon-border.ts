import { Directive, ElementRef, HostListener, input } from '@angular/core';
import { getPokemonColor } from './pokemon.model';

@Directive({
  selector: '[appPokemonBorder]'
})
export class PokemonBorder {
  private initialColor: string;
  pokemonType = input.required<string>();

  constructor(private el: ElementRef) { 
    this.initialColor = el.nativeElement.style.borderColor;
    this.el.nativeElement.style.borderWidth = '2px';
  }

  @HostListener('mouseenter') onMouseEnter() {
    const color = getPokemonColor(this.pokemonType());
    this.setBorderColor(color);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setBorderColor(this.initialColor);
  }

  setBorderColor(color: string) {
    this.el.nativeElement.style.borderColor = color;
  }



}
