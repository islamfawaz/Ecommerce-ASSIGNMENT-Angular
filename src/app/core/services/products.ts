import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
	id: number;
	name: string;
	description?: string;
	price: number;
	imageUrl?: string;
	pictureUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class Products {
	private readonly productsSignal = signal<Product[]>([]);
	readonly products = computed(() => this.productsSignal());
	readonly loaded = signal(false);
	readonly loading = signal(false);
	readonly error = signal<string | null>(null);

	constructor(private http: HttpClient) {}

	loadAll(): void {
		if (this.loading()) return;
		this.loading.set(true);
		this.error.set(null);
		this.http.get<any>('/products').subscribe({
			next: (res) => {
				const list: Product[] = Array.isArray(res)
					? res
					: (res?.items ?? res?.data ?? res?.result ?? res?.products ?? []);
				this.productsSignal.set(list);
				this.loaded.set(true);
				this.loading.set(false);
			},
			error: () => {
				this.error.set('Failed to load products');
				this.loading.set(false);
			}
		});
	}

	getById(id: number): Observable<Product> {
		return this.http.get<Product>(`/products/${id}`);
	}
}
