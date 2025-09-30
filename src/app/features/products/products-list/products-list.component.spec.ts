import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductsListComponent } from './products-list.component';

describe('ProductsListComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductsListComponent, HttpClientTestingModule]
    });
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductsListComponent);
    const comp = fixture.componentInstance;
    expect(comp).toBeTruthy();
  });

  it('should render products after load', () => {
    const fixture = TestBed.createComponent(ProductsListComponent);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();

    const req = http.expectOne('/api/products');
    req.flush([
      { id: 1, name: 'P1', price: 10 },
      { id: 2, name: 'P2', price: 20 }
    ]);

    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('li.card').length).toBe(2);
  });
}); 