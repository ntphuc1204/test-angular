import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: '1',
      title: 'Áo Hoodie FTU',
      icon: 'assets/images/feature01.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Áo hoodie FTU chất liệu nỉ dày, form rộng, giữ ấm tốt.',
      rating: 4.8,
      category: 'hoodie',
      colors: ['black', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '2',
      title: 'Áo Thun FTU',
      icon: 'assets/images/feature04.png',
      price: 250000,
      desc: 'Áo thun FTU cotton 100%, thoáng mát.',
      rating: 4.5,
      category: 'tshirt',
      colors: ['white', 'gray', 'red'],
      sizes: ['M', 'L', 'XL']
    },
    {
      id: '3',
      title: 'Áo Bomber FTU Basic',
      icon: 'assets/images/feature02.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Bomber FTU basic dễ phối đồ, phong cách trẻ trung.',
      rating: 4.7,
      category: 'bomber',
      colors: ['black', 'red', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '4',
      title: 'Áo thun 1960',
      icon: 'assets/images/feature03.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Áo thun 1960 dễ phối đồ, phong cách trẻ trung.',
      rating: 4.7,
      category: 'tshirt',
      colors: ['black', 'red', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '5',
      title: 'Áo Hoodie FTU',
      icon: 'assets/images/feature01.png',
      price: 250000,
      desc: 'Áo Hoodie FTU cotton 100%, thoáng mát.',
      rating: 4.5,
      category: 'tshirt',
      colors: ['white', 'gray', 'red'],
      sizes: ['M', 'L', 'XL']
    },
    {
      id: '6',
      title: 'Áo Bomber FTU Basic',
      icon: 'assets/images/feature02.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Bomber FTU basic dễ phối đồ, phong cách trẻ trung.',
      rating: 4.7,
      category: 'bomber',
      colors: ['black', 'red', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '7',
      title: 'Áo Hoodie 1960',
      icon: 'assets/images/feature01.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Áo Hoodie 1960 dễ phối đồ, phong cách trẻ trung.',
      rating: 4.7,
      category: 'tshirt',
      colors: ['black', 'red', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '8',
      title: 'Áo Hoodie FTU',
      icon: 'assets/images/feature01.png',
      price: 250000,
      desc: 'Áo Hoodie FTU cotton 100%, thoáng mát.',
      rating: 4.5,
      category: 'tshirt',
      colors: ['white', 'gray', 'red'],
      sizes: ['M', 'L', 'XL']
    },
    {
      id: '9',
      title: 'Áo Bomber FTU Basic',
      icon: 'assets/images/feature02.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Bomber FTU basic dễ phối đồ, phong cách trẻ trung.',
      rating: 4.7,
      category: 'bomber',
      colors: ['black', 'red', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '10',
      title: 'Áo Hoodie 1960',
      icon: 'assets/images/feature02.png',
      price: 350000,
      priceOld: 420000,
      desc: 'Áo Hoodie 1960 dễ phối đồ, phong cách trẻ trung.',
      rating: 4.7,
      category: 'tshirt',
      colors: ['black', 'red', 'gray'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '11',
      title: 'Bình giữ nhiệt FTU',
      icon: 'assets/images/feature05.png',
      price: 180000,
      priceOld: 200000,
      desc: 'làm từ inox cao cấp, có nắp kín chống rò rỉ, phù hợp để mang theo khi đi học, đi làm, du lịch hoặc tập thể thao. Thiết kế gọn nhẹ, dễ sử dụng và an toàn cho sức khỏe.',
      rating: 4.7,
      category: 'gift',
      colors: [ 'red', 'blue'],
      sizes: ['350ml', '500ml'],
    },
    {
      id: '12',
      title: 'Bình đựng nước Basic',
      icon: 'assets/images/feature06.png',
      price: 180000,
      priceOld: 200000,
      desc: 'Bình đựng nước dùng để chứa và mang theo nước uống hằng ngày. Sản phẩm nhẹ, dễ sử dụng, tiện lợi khi đi học, đi làm, tập thể thao hoặc du lịch, giúp bổ sung nước kịp thời và bảo vệ sức khỏe.',
      rating: 4.7,
      category: 'gift',
      colors: [ 'red', 'blue'],
      sizes: ['350ml', '500ml'],
    }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }
  getTopRated(limit: number = 4): Product[] {
    return [...this.products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }

}
