import { Component } from '@angular/core';
import { CreatePokemonDto, Pokemon, PokemonService } from '../../services/pokemon_service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-criar-pokemon',
  standalone: false,
  templateUrl: './criar-pokemon.html',
  styleUrl: './criar-pokemon.css',
})
export class CriarPokemon {
  pokemons: Pokemon[] = [];
  newPokemon: CreatePokemonDto = {
    nome: '',
    tipo: '',
    fotoPokemon: '',
    informacoes: ''
  };

  constructor(private pokemonService: PokemonService, private messageService: MessageService) {}

  onSubmit() {
    this.pokemonService.createPokemon(this.newPokemon).subscribe({
      next: (pokemon: Pokemon) => {
        this.pokemons.push(pokemon);
        this.newPokemon = { nome: '', tipo: '', fotoPokemon: '', informacoes: '' }; // Limpa o formulário
        this.messageService.add({severity:'success', summary:'Sucesso', detail:'Pokémon criado com sucesso!'});
        setTimeout(() => {
          window.location.reload();
        }, 1200);
      },
      error: (err) => {
        // Trate o erro conforme necessário
        console.error('Erro ao criar Pokémon:', err);
      }
    });
  }
}