import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HERO_DATA, FEATURES_DATA, TESTIMONIALS_DATA, FOOTER_LINKS } from '../../data/data';

@Component({
  standalone: true, // ✅ BẮT BUỘC
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  hero = HERO_DATA;
  features = FEATURES_DATA;
  testimonials = TESTIMONIALS_DATA;
  footerLinks = FOOTER_LINKS;
}
