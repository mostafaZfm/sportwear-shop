import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Product} from '../../../models/productModel';
@Component({
  selector: 'app-product-component',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-component.html',
  styleUrl: './product-component.scss',
})
export class ProductComponent {
  @Input() product!: Product;
  @Input() showActions: boolean = true;
  @Output() addToCart = new EventEmitter<Product>();

  selectedSize: string = 'M';
  selectedColor: string = 'مشکی';

  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }

  get discountedPrice(): number {
    if (this.product.discount && this.product.discount > 0) {
      return this.product.price - (this.product.price * this.product.discount / 100);
    }
    return this.product.price;
  }
}
