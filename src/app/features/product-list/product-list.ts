import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../product-card/product-card';
import { Product as ProductService } from '../../services/product';
import { Router } from '@angular/router';
import { Search } from '@primeicons/angular/search';
import { InputText } from 'primeng/inputtext';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  finalize,
  map,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';

@Component({
  imports: [ProductCard, InputText, Search],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  loadError = signal('');
  loading = signal(false);
  private productService = inject(ProductService);
  private router = inject(Router);
  readonly keyword = signal('');
  private readonly keywordChanges = toObservable(this.keyword);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.keywordChanges
      .pipe(
        map((keyword) => keyword.trim()),
        debounceTime(300),
        startWith(''),
        distinctUntilChanged(),
        switchMap((keyword) => {
          this.loadError.set('');
          this.loading.set(true);

          return this.productService.fetchProducts(keyword).pipe(
            catchError(() => {
              this.loadError.set('商品載入失敗，請稍後再試');
              return of([]);
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((products) => this.products.set(products));
  }

  viewProduct(product: Product): void {
    this.router.navigate(['/product', product.id]);
  }
}
