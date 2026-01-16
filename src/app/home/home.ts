import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  mostrarModalCriarPokemon = false;

  abrirModalCriarPokemon() {
    this.mostrarModalCriarPokemon = true;
  }

  fecharModalCriarPokemon() {
    this.mostrarModalCriarPokemon = false;
  }
}
