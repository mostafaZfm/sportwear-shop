import { Component } from '@angular/core';
import {Product} from '../../../models/productModel';
import {ProductService} from '../../../services/product/product-service';
import {CartService} from '../../../services/cart/cart-service';
import {ProductComponent} from '../product-component/product-component';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [
    ProductComponent,
    RouterLink
  ],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
})
export class HomeComponent {
  featuredProducts: Product[] = [];
  newProducts: Product[] = [];
  isLoading: boolean = true;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;

    this.productService.getProducts().subscribe({
      next: (products) => {
        // 4 محصول ویژه
        this.featuredProducts = products
          .filter(p => p.isFeatured)
          .slice(0, 4);

        // 4 محصول جدید
        this.newProducts = products
          .filter(p => p.isNew)
          .slice(0, 4);

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.isLoading = false;
      }
    });
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    // نمایش پیام موفقیت
    alert(`${product.name} به سبد خرید اضافه شد!`);
  }
}
