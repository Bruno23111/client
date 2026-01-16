import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriarPokemon } from './criar-pokemon';

describe('CriarPokemon', () => {
  let component: CriarPokemon;
  let fixture: ComponentFixture<CriarPokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CriarPokemon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CriarPokemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
