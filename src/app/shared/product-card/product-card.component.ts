import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export interface ProductCard {
  id: string;
  title: string;
  icon: string;
  price: number;
  priceOld?: number;
  colors?: string[];
  sizes?: string[];
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: ProductCard;
  constructor(private router: Router) {}

  goToDetail() {
    this.router.navigate(['/product', this.product.id]);
  }
  selectedColor?: string;
  selectedSize?: string;

  selectColor(color: string) {
    this.selectedColor = color;
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }
}
