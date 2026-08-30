import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NuevoLibros } from './nuevo-libros';

describe('NuevoLibros', () => {
  let component: NuevoLibros;
  let fixture: ComponentFixture<NuevoLibros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoLibros],
    }).compileComponents();

    fixture = TestBed.createComponent(NuevoLibros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
