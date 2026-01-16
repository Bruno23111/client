import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  @Output() abrirCriarPokemon = new EventEmitter<void>();
  @Output() buscarPokemon = new EventEmitter<string>();

  termoBusca: string = '';

  onBuscar(event: Event) {
    event.preventDefault();
    this.buscarPokemon.emit(this.termoBusca.trim());
  }
}
