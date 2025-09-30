import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { Products, Product } from './products';

describe('Products', () => {
  let service: Products;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(Products);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load all products and set state', () => {
    const list: Product[] = [
      { id: 1, name: 'P1', price: 10 },
      { id: 2, name: 'P2', price: 20 }
    ];
    service.loadAll();
    const req = httpMock.expectOne('/api/products');
    expect(req.request.method).toBe('GET');
    req.flush(list);

    expect(service.products()).toEqual(list);
    expect(service.loaded()).toBeTrue();
    expect(service.loading()).toBeFalse();
  });

  it('getById should request product by id', () => {
    let result: Product | undefined;
    service.getById(5).subscribe((p) => (result = p));
    const req = httpMock.expectOne('/api/products/5');
    expect(req.request.method).toBe('GET');
    req.flush({ id: 5, name: 'P5', price: 50 });
    expect(result).toEqual({ id: 5, name: 'P5', price: 50 });
  });
});
