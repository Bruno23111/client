import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { Carrossel } from './carrossel/carrossel';
import { CriarPokemon } from './criar-pokemon/criar-pokemon';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

@NgModule({
  declarations: [
    Header,
    Footer,
    Carrossel,
    CriarPokemon
  ],
  imports: [
    CommonModule,
    FormsModule,
    TagModule,
    ButtonModule,
    NgbDropdownModule,
    ToastModule,
    ConfirmDialogModule
  ],
  exports: [
    Header,
    Footer,
    Carrossel,
    CriarPokemon
  ],
  providers: [
    MessageService,
    ConfirmationService
  ]
})
export class LayoutModule { 

}