import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pokemon {
  id: number;
  nome: string;
  tipo: string;
  fotoPokemon: string;
  informacoes: string;
}

export type CreatePokemonDto = Omit<Pokemon, 'id'>;

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private apiUrl = 'http://localhost:5219/api/pokemon';

  constructor(private http: HttpClient) {}

  getPokemons(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(this.apiUrl);
  }

  createPokemon(pokemon: CreatePokemonDto): Observable<Pokemon> {
    return this.http.post<Pokemon>(this.apiUrl, pokemon);
  }

  deletePokemon(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updatePokemon(pokemon: Pokemon): Observable<Pokemon> {
    return this.http.put<Pokemon>(`${this.apiUrl}/${pokemon.id}`, pokemon);
  }

  searchPokemons(nome: string): Observable<Pokemon[]> {
  return this.http.get<Pokemon[]>(`${this.apiUrl}/search?nome=${encodeURIComponent(nome)}`);
}
}