import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output
} from '@angular/core';

import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit, OnDestroy {

  @Output() addToCart = new EventEmitter<string>();

  products = [
  {
    id: 1,
    name: 'Galaxy S26 Ultra',
    price: 1200,
    imageUrl: '/images/s26u.png'
  },
  {
    id: 2,
    name: 'Galaxy S26',
    price: 799,
    imageUrl: '/images/s26.png'
  },
  {
    id: 3,
    name: 'Galaxy S26 Plus',
    price: 999,
    imageUrl: '/images/s25.png'
  },
  {
    id: 4,
    name: 'Galaxy S25 Ultra',
    price: 1000,
    imageUrl: '/images/s25u.png'
  },
  {
    id: 5,
    name: 'iPhone 17 Pro Max',
    price: 1200,
    imageUrl: '/images/17pm.png'
  },
  {
    id: 6,
    name: 'iPhone 16 Pro Max',
    price: 1099,
    imageUrl: '/images/16pm.png'
  },
  {
    id: 7,
    name: 'iPhone 15 Pro Max',
    price: 999,
    imageUrl: '/images/15pm.png'
  },
  {
    id: 8,
    name: 'iPhone 14 Pro Max',
    price: 899,
    imageUrl: '/images/14pm.png'
  }
];

  ngOnInit() {
    console.log('Product List initialized');
  }

  ngOnDestroy() {
    console.log('Product List destroyed');
  }

  onAddToCart(productName: string) {
    console.log(productName + ' added');

    this.addToCart.emit(productName);
  }
}