import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { ProductFilterComponent, ProductFilter } from '../../shared/product-filter/product-filter.component';
import { ProductService } from '../../service/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-fashion',
  standalone: true,
  imports: [
    CommonModule,
    ProductCardComponent,
    ProductFilterComponent,
  ],
  templateUrl: './fashion.component.html',
  styleUrls: ['./fashion.component.scss'],
})
export class FashionComponent {
  allProducts: Product[] = [];
  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.allProducts = this.productService.getAll();
    this.products = [...this.allProducts];
  }

  onFilterChange(filter: ProductFilter) {
    this.products = this.allProducts.filter(p => {

      // CATEGORY
      if (filter.category && p.category !== filter.category) {
        return false;
      }

      // PRICE
      if (p.price > filter.maxPrice) {
        return false;
      }

      // COLOR (ít nhất 1 màu trùng)
      if (
        filter.colors.length &&
        !filter.colors.some(c => p.colors.includes(c))
      ) {
        return false;
      }

      // SIZE (ít nhất 1 size trùng)
      if (
        filter.sizes.length &&
        !filter.sizes.some(s => p.sizes.includes(s))
      ) {
        return false;
      }

      return true;
    });
  }

}
