import { Component, OnInit } from '@angular/core';
import { PokemonService, Pokemon, CreatePokemonDto } from '../../services/pokemon_service';
import { MessageService } from 'primeng/api';
import { ConfirmationService } from 'primeng/api';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-carrossel',
  standalone: false,
  templateUrl: './carrossel.html',
  styleUrl: './carrossel.css',
})
export class Carrossel implements OnInit {
  pokemons: Pokemon[] = [];
  newPokemon: CreatePokemonDto = {
    nome: '',
    tipo: '',
    fotoPokemon: '',
    informacoes: ''
  };

  selectedPokemon: Pokemon | null = null;
  editPokemon: Pokemon | null = null;
  editForm: CreatePokemonDto = {
    nome: '',
    tipo: '',
    fotoPokemon: '',
    informacoes: ''
  };

  constructor(private pokemonService: PokemonService, private messageService: MessageService, private confirmationService: ConfirmationService, private cdr: ChangeDetectorRef) { }


  ngOnInit(): void {
    this.carregarPokemons();
  }

  carregarPokemons(): void {
    this.pokemonService.getPokemons().subscribe(pokemons => {
      this.pokemons = [...pokemons];
      this.cdr.detectChanges();
    });
  }

  onBuscarPokemon(nome: string): void {
    if (!nome) {
      this.carregarPokemons();
      return;
    }

    if (nome == ' ') {
      this.carregarPokemons();
      return;
    }


    this.pokemonService.searchPokemons(nome).subscribe(pokemons => {
      this.pokemons = [...pokemons];
      this.cdr.detectChanges();
    });
  }


  abrirDetalhesPokemon(pokemon: Pokemon): void {
    this.selectedPokemon = pokemon;
    this.falarDescricao(pokemon.informacoes);
  }



  falarDescricao(descricao: string): void {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(descricao);
      utterance.lang = 'En-US';
      window.speechSynthesis.speak(utterance);
    }
  }

  fecharDetalhesPokemon(): void {
    this.selectedPokemon = null;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  abrirEditarPokemon(pokemon: Pokemon): void {
    this.editPokemon = pokemon;
    this.editForm = {
      nome: pokemon.nome,
      tipo: pokemon.tipo,
      fotoPokemon: pokemon.fotoPokemon,
      informacoes: pokemon.informacoes
    };
  }

  fecharEditarPokemon(): void {
    this.editPokemon = null;
  }

  salvarEdicaoPokemon(): void {
    if (this.editPokemon) {
      const atualizado = { ...this.editPokemon, ...this.editForm };
      this.pokemonService.updatePokemon(atualizado).subscribe(pokemonAtualizado => {
        const idx = this.pokemons.findIndex(p => p.id === pokemonAtualizado.id);
        if (idx > -1) this.pokemons[idx] = pokemonAtualizado;
        this.fecharEditarPokemon();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Pokémon atualizado com sucesso!' });
      });

    }
  }

  abrirDeletarPokemon(pokemon: Pokemon): void {
    this.confirmationService.confirm({
      message: `Tem certeza que deseja deletar o Pokémon ${pokemon.nome}?`,
      header: 'Confirmação',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sim',
      rejectLabel: 'Não',
      accept: () => {
        this.pokemonService.deletePokemon(pokemon.id).subscribe(() => {
          this.pokemons = this.pokemons.filter(p => p.id !== pokemon.id);
          this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Pokémon deletado com sucesso!' });
        });
      }
    });
  }

  getSeverity(type: string | null | undefined): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | null | undefined {
    if (!type) return 'secondary';
    const lower = type.toLowerCase();

    if (lower.includes('veneno')) return 'danger';
    if (lower.includes('fantasma')) return 'contrast';
    if (lower.includes('lutador')) return 'warn';
    if (lower.includes('aço')) return 'info';

    return 'secondary';
  }
}