import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { ProductFilterComponent, ProductFilter } from '../../shared/product-filter/product-filter.component';
import { ProductService } from '../../service/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-souvenirs',
  standalone: true,
  imports: [
    CommonModule,
    ProductCardComponent,
    ProductFilterComponent,
  ],
  templateUrl: './souvenirs.component.html',
  styleUrls: ['./souvenirs.component.scss']
})
export class SouvenirsComponent {
  allProducts: Product[] = [];
  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.allProducts = this.productService.getAll().sort((a, b) => {
      if (a.category === 'gift' && b.category !== 'gift') return -1;
      if (a.category !== 'gift' && b.category === 'gift') return 1;
      return 0;
    });;;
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
