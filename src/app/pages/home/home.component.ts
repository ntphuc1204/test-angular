import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HERO_DATA, FEATURES_DATA, BANNER_DATA, FOOTER_LINKS } from '../../data/data';
import { ProductService } from '../../service/product.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
  standalone: true, // ✅ BẮT BUỘC
  selector: 'app-home',
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  hero = HERO_DATA;
  features = FEATURES_DATA;
  footerLinks = FOOTER_LINKS;
  banners = BANNER_DATA;
  activeBannerIndex = 0;
  topProducts: Product[] = [];

  constructor(private productService: ProductService) {
    this.topProducts = this.productService.getTopRated(4);
  }

  selectBanner(index: number) {
    this.activeBannerIndex = index;
  }
}
