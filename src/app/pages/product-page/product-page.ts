import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product as ProductService } from '../../services/product';
import { Product as ProductModel } from '../../models/product';
import { ProductDetail } from '../../features/product-detail/product-detail';
import { finalize } from 'rxjs';

@Component({
  imports: [ProductDetail],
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

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    this.loadError.set('');
    this.productService.fetchProductById(id).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: book => this.product.set(book),
      error: () => this.loadError.set('商品載入失敗或找不到商品'),
    });
  }
}
