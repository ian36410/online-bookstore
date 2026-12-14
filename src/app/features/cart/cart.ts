import { Component, inject } from '@angular/core';
import { CartItem } from '../../models/cart-item';
import { Cart as CartService } from '../../services/cart';
import { PricePipe } from '../../pipes/price-pipe';
import { ButtonDirective } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';

@Component({
  imports: [PricePipe, TableModule, ButtonDirective, ConfirmDialog],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
  providers: [ConfirmationService],
})
export class Cart {
  protected readonly cartService = inject(CartService);
  protected readonly trackCartItem = (_index: number, item: CartItem) => item.product.id;
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);
  protected confirmRemove(item: CartItem, event: MouseEvent): void {
    const { id, name } = item.product;

    this.confirmationService.confirm({
      target: event.currentTarget ?? undefined,
      header: '刪除商品',
      message: `要從購物車移除《${name}》嗎？`,
      rejectButtonProps: { label: '取消', severity: 'secondary' },
      acceptButtonProps: { label: '刪除', severity: 'danger' },
      accept: () => {
        this.cartService.removeItem(id);
        this.messageService.add({
          severity: 'success',
          summary: '刪除成功',
          detail: name,
        });
      },
    });
  }
}
