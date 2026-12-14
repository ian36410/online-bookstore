import { Component, DestroyRef, inject, numberAttribute, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product as ProductService } from '../../services/product';
import { Product as ProductModel } from '../../models/product';
import { ProductDetail } from '../../features/product-detail/product-detail';
import { catchError, distinctUntilChanged, EMPTY, finalize, forkJoin, map, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [ProductDetail, RouterLink],
  selector: 'app-product-page',
  styleUrl: './product-page.css',
  templateUrl: './product-page.html',
})
export class ProductPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  product = signal<ProductModel | undefined>(undefined);
  loading = signal(false);
  loadError = signal('');
  private readonly destroyRef = inject(DestroyRef);
  readonly relatedProducts = signal<ProductModel[]>([]);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => numberAttribute(params.get('id'))),
        distinctUntilChanged(),
        switchMap((id) => {
          this.loadError.set('');

          if (!Number.isSafeInteger(id) || id <= 0) {
            this.loadError.set('找不到商品');
            return EMPTY;
          }

          this.loading.set(true);

          return forkJoin({
            product: this.productService.fetchProductById(id),
            products: this.productService.fetchProducts(),
          }).pipe(
            catchError(() => {
              this.loadError.set('商品載入失敗或找不到商品');
              return EMPTY;
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ product, products }) => {
        this.product.set(product);
        this.relatedProducts.set(
          products.filter((book) => book.category === product.category && book.id !== product.id),
        );
      });
  }
}
