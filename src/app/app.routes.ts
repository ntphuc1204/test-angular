import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component')
        .then(m => m.MainLayoutComponent),
    data: { breadcrumb: 'Trang chủ' },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home.component')
            .then(m => m.HomeComponent),
        data: { breadcrumb: '' }
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact/contact.component')
            .then(m => m.ContactComponent),
        data: { breadcrumb: 'Liên hệ' }
      },
      {
        path: 'fashion',
        loadComponent: () =>
          import('./pages/fashion/fashion.component')
            .then(m => m.FashionComponent),
        data: { breadcrumb: 'PHỤ KIỆN & THỜI TRANG' }
      },
      {
        path: 'product/:id',
        loadComponent: () =>
          import('./pages/product-detail/product-detail.component')
            .then(m => m.ProductDetailComponent),
        data: { breadcrumb: 'Chi tiết sản phẩm' }
      },
      {
        path: 'souvenirs',
        loadComponent: () =>
          import('./pages/souvenirs/souvenirs.component')
            .then(m => m.SouvenirsComponent),
        data: { breadcrumb: 'QÙA TẶNG & LƯU NIỆM' }
      },
      {
        path: 'chart',
        loadComponent: () =>
          import('./pages/chart/chart.component')
            .then(m => m.ChartComponent),
        data: { breadcrumb: 'Chart' }
      },

    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
