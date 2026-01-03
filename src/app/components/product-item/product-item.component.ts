import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent {

  @Input() product!: Product;

  @Output() addToCartEvent = new EventEmitter<{ product: Product; quantity: number }>();

  quantity: number = 1;

  onQuantityChange(value: number) {
    this.quantity = value;
  }

  addToCart() {
    this.addToCartEvent.emit({
      product: this.product,
      quantity: this.quantity
    });
  }
}
