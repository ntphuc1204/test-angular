import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ProductFilter {
  category: string | null;
  maxPrice: number;
  colors: string[];
  sizes: string[];
}

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.component.html',
  styleUrls: ['./product-filter.component.scss'],
})
export class ProductFilterComponent {
  @Input() products: any[] = [];

  @Output() filterChange = new EventEmitter<ProductFilter>();

  selectedCategory: string | null = null;
  maxPrice = 1000000;
  selectedColors: string[] = [];
  selectedSizes: string[] = [];

  categories = [
    { key: null, label: 'Tất cả' },
    { key: 'hoodie', label: 'Áo Hoodie' },
    { key: 'tshirt', label: 'Áo thun' },
    { key: 'bomber', label: 'Áo bomber' },
    { key: 'gift', label: 'Quà tặng' },
  ];

  toggleColor(color: string) {
    this.selectedColors.includes(color)
      ? this.selectedColors = this.selectedColors.filter(c => c !== color)
      : this.selectedColors.push(color);
  }

  toggleSize(size: string) {
    this.selectedSizes.includes(size)
      ? this.selectedSizes = this.selectedSizes.filter(s => s !== size)
      : this.selectedSizes.push(size);
  }

  applyFilter() {
    this.filterChange.emit({
      category: this.selectedCategory,
      maxPrice: this.maxPrice,
      colors: this.selectedColors,
      sizes: this.selectedSizes,
    });
  }

  resetFilter() {
    this.selectedCategory = null;
    this.maxPrice = 1000000;
    this.selectedColors = [];
    this.selectedSizes = [];
    this.applyFilter();
  }

  getCategoryCount(category: string | null) {
    if (!category) return this.products.length;
    return this.products.filter(p => p.category === category).length;
  }
}
