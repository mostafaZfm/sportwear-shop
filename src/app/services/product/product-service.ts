import { Injectable } from '@angular/core';
import {Product, ProductFilter} from '../../models/productModel';
import {HttpClient} from '@angular/common/http';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private mockProducts: Product[] = this.generateMockProducts();
  constructor() {}


  // دریافت همه محصولات
  getProducts(): Observable<Product[]> {
    return of(this.mockProducts);
  }

  // دریافت محصولات براساس id
  getProductById(filters : ProductFilter): Observable<Product[]> {
    let filtered = [...this.mockProducts];

    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    if (filters.sportType) {
      filtered = filtered.filter(p => p.sportType === filters.sportType);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= filters.maxPrice!);
    }

    // مرتب‌سازی
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
          break;
      }
    }

    return of(filtered);

  }

  searchProducts(query: string): Observable<Product[]> {
    const results = this.mockProducts.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    return of(results);
  }




  // تولید محصولات نمونه (Mock)
  private generateMockProducts(): Product[] {
    const products: Product[] = [];
    const categories = ['T-Shirt', 'Shorts', 'Shoes', 'Jacket', 'Accessories'];
    const sportTypes = ['Running', 'Football', 'Basketball', 'Yoga', 'Gym'];
    const colors = ['مشکی', 'آبی', 'سفید', 'قرمز', 'سبز', 'خاکستری'];
    const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

    for (let i = 1; i <= 20; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const sportType = sportTypes[Math.floor(Math.random() * sportTypes.length)];
      const price = Math.floor(Math.random() * 300000) + 50000;

      products.push({
        id: i,
        name: `${category} ورزشی ${sportType} مدل ${i}`,
        description: `توضیحات کامل محصول شماره ${i}. این محصول مناسب ورزش ${sportType} است و از جنس باکیفیت ساخته شده است.`,
        price: price,
        originalPrice: price * 1.2, // 20% گران‌تر برای تخفیف
        discount: Math.random() > 0.7 ? 15 : 0,
        category: category as any,
        sportType: sportType as any,
        sizes: sizes.slice(0, Math.floor(Math.random() * 3) + 2),
        colors: colors.slice(0, Math.floor(Math.random() * 3) + 2),
        images: [`https://picsum.photos/300/200?random=${i}`, `https://picsum.photos/300/200?random=${i+100}`],
        stock: Math.floor(Math.random() * 100),
        rating: Math.floor(Math.random() * 3) + 2, // بین 2 تا 5
        reviews: Math.floor(Math.random() * 200),
        isNew: Math.random() > 0.5,
        isFeatured: Math.random() > 0.7,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000)
      });
    }

    return products;
  }



}

