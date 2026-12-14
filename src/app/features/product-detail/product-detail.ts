import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Product } from '../../models/product';
import { PricePipe } from '../../pipes/price-pipe';
import { Cart } from '../../services/cart';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  imports: [NgOptimizedImage, PricePipe],
  selector: 'app-product-detail',
  styleUrl: './product-detail.css',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  product = input.required<Product>();
  protected readonly cartService = inject(Cart);
  private readonly router = inject(Router);
  private readonly messageService = inject(MessageService);

  quantity = linkedSignal({
    source: this.product,
    computation: () => 1,
  });

  increaseQuantity(): void {
    this.quantity.update((value) => value + 1);
  }

  decreaseQuantity(): void {
    this.quantity.update((value) => value - 1);
  }

  subtotal = computed(() => this.quantity() * this.product().price);

  addToCart(): void {
    const isAdded = this.cartService.addItem(this.product(), this.quantity());
    if (isAdded) {
      this.messageService.add({
        severity: 'success',
        summary: '已加入購物車',
        detail: this.product().name,
      });
      this.router.navigate(['/home']);
    }
  }
}
