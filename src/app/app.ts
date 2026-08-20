import { Component, signal } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { ProductList } from './components/product-list/product-list';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    ProductList
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  cartCount = signal(0);

  onAddToCart() {

    this.cartCount.update(
      count => count + 1
    );

  }

}