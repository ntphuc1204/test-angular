import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { BreadcrumbComponent } from '../../shared/c-breadcrum/c-breadcrum.component';

@Component({
  standalone: true, // ✅ BẮT BUỘC
  selector: 'app-main-layout',
  imports: [RouterOutlet, HeaderComponent, FooterComponent , BreadcrumbComponent],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {}
