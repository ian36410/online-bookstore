import { Component, inject } from '@angular/core';
import { CartItem } from '../../models/cart-item';
import { Cart as CartService } from '../../services/cart';
import { PricePipe } from '../../pipes/price-pipe';
import { ButtonDirective } from 'primeng/button';
import { TableModule } from 'primeng/table';

@Component({
  imports: [PricePipe, TableModule, ButtonDirective],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  protected readonly cartService = inject(CartService);
  protected readonly trackCartItem = (_index: number, item: CartItem) => item.product.id;
}
