import { Injectable } from '@angular/core';
import {Cart} from '../../models/cartModel';
import {Product} from '../../models/productModel';
import {BehaviorSubject, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartKey = 'sportwear_cart';
  private cartSubject = new BehaviorSubject<Cart>(this.getCartFromStorage());

  cart$: Observable<Cart> = this.cartSubject.asObservable();

  constructor() {}

  // افزودن به سبد خرید
  addToCart(product: Product, quantity: number = 1, size: string = 'M', color: string = 'مشکی'): void {
    const currentCart = this.getCartFromStorage();
    const existingItem = currentCart.items.find(item =>
      item.product.id === product.id &&
      item.selectedSize === size &&
      item.selectedColor === color
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.items.push({
        product,
        quantity,
        selectedSize: size,
        selectedColor: color
      });
    }

    this.updateCart(currentCart);
  }

  // حذف از سبد خرید
  removeFromCart(itemId: number): void {
    const currentCart = this.getCartFromStorage();
    currentCart.items = currentCart.items.filter(item => item.product.id !== itemId);
    this.updateCart(currentCart);
  }

  // به‌روزرسانی تعداد
  updateQuantity(itemId: number, quantity: number): void {
    const currentCart = this.getCartFromStorage();
    const item = currentCart.items.find(item => item.product.id === itemId);

    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(itemId);
      } else {
        item.quantity = quantity;
        this.updateCart(currentCart);
      }
    }
  }

  // خالی کردن سبد
  clearCart(): void {
    this.updateCart({ items: [], total: 0, itemCount: 0 });
  }

  // محاسبه مجموع
  private calculateTotal(cart: Cart): Cart {
    cart.total = cart.items.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    cart.itemCount = cart.items.reduce((count, item) => {
      return count + item.quantity;
    }, 0);

    return cart;
  }

  // ذخیره در localStorage
  private updateCart(cart: Cart): void {
    const updatedCart = this.calculateTotal(cart);
    localStorage.setItem(this.cartKey, JSON.stringify(updatedCart));
    this.cartSubject.next(updatedCart);
  }

  // دریافت از localStorage
  private getCartFromStorage(): Cart {
    const stored = localStorage.getItem(this.cartKey);
    if (stored) {
      const cart = JSON.parse(stored);
      // تبدیل تاریخ‌ها
      cart.items.forEach((item: any) => {
        if (item.product.createdAt) {
          item.product.createdAt = new Date(item.product.createdAt);
        }
      });
      return cart;
    }
    return { items: [], total: 0, itemCount: 0 };
  }

  // بررسی وجود محصول در سبد
  isInCart(productId: number): boolean {
    const cart = this.getCartFromStorage();
    return cart.items.some(item => item.product.id === productId);
  }
}
