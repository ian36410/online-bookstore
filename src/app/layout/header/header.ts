import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cart';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Book } from '@primeicons/angular/book';
import { ShoppingCart } from '@primeicons/angular/shopping-cart';
import { Auth } from '../../services/auth';

@Component({
  imports: [RouterLink, RouterLinkActive, Book, ShoppingCart],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly cartService = inject(Cart);
  protected readonly authService = inject(Auth);
}
