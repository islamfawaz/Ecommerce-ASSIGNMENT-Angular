import { Component, OnInit, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Products } from '../../../core/services/products';

@Component({
	selector: 'app-products-list',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './products-list.component.html',
	styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit {
	private readonly productsService = inject(Products);

	readonly products = this.productsService.products;
	readonly loading = this.productsService.loading;
	readonly error = this.productsService.error;

	ngOnInit(): void {
		if (!this.productsService.loaded()) {
			this.productsService.loadAll();
		}
	}

	toImg(path?: string): string {
		if (!path) return '';
		if (/^https?:\/\//i.test(path)) return path;
		const cleaned = path.replace(/^\/+/, '');
		if (cleaned.startsWith('images/')) return `/${cleaned}`;
		return `/images/${cleaned}`;
	}

	onImgError(ev: Event): void {
		const img = ev.target as HTMLImageElement | null;
		if (!img) return;
		img.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='180'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='Arial' font-size='14'>No image</text></svg>";
	}
} 