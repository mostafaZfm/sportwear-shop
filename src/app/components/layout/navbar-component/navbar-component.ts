import {Component, OnInit} from '@angular/core';
import {Cart} from '../../../models/cartModel';
import {CartService} from '../../../services/cart/cart-service';
import { RouterLink, RouterLinkActive } from '@angular/router'; // این خط اضافه شود
import { CommonModule } from '@angular/common'; // این خط اضافه شود
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar-component',
  standalone : true,
  imports: [
    CommonModule,
    RouterLink,            // برای routerLink
    RouterLinkActive,
    FormsModule,
  ],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.scss',
})
export class NavbarComponent implements OnInit {

  cart: Cart = { items: [], total: 0, itemCount: 0 };
  searchQuery = '';
  isMenuCollapsed = true;

  categories = [
    { name: 'همه محصولات', value: '' },
    { name: 'تی‌شرت', value: 'T-Shirt' },
    { name: 'شلوارک', value: 'Shorts' },
    { name: 'کفش', value: 'Shoes' }
  ];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  searchProducts(event: Event): void {
    event.preventDefault();
    if (this.searchQuery.trim()) {
      console.log('Searching for:', this.searchQuery);
      // بعداً پیاده‌سازی می‌شود
    }
  }

}
