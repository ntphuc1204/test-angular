import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { ProductService } from '../../service/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-fashion',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './fashion.component.html',
  styleUrls: ['./fashion.component.scss']
})
export class FashionComponent {
  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.products = this.productService.getAll();
  }
}
