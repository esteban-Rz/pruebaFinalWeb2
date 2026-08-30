import { TestBed } from '@angular/core/testing';
import { LibrosServ } from './librosService';

describe('Libros', () => {
  let service: LibrosServ;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibrosServ);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
