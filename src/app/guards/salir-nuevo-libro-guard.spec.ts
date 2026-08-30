import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { salirNuevoLibroGuard } from './salir-nuevo-libro-guard';

describe('salirNuevoLibroGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => salirNuevoLibroGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
