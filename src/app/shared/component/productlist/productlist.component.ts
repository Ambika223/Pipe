import { Component, OnInit } from '@angular/core';
import { ProductArrService } from '../../services/product-arr.service';
import { Iproduct } from '../../model/productInterface';

@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.component.html',
  styleUrls: ['./productlist.component.scss']
})
export class ProductlistComponent implements OnInit {

  constructor(private _productArr: ProductArrService) { }

  products: Iproduct[] = this._productArr.getProducts()

  filterdProducts: Iproduct[] = []
  searchProduct: string = '';
  searchCategory: string[] = []
  selectedCategory: string = ''

  ngOnInit(): void {
    let category = this.products.map(p => p.category)
    // console.log(category)
    this.searchCategory = [...new Set(category)]
    // console.log(this.searchCategory)
  }

  onSearch(eve: Event) {
    let value = (eve.target as HTMLInputElement).value
    // console.log(value)
    this.searchProduct = value
  }

  onChangeCategory(eve: Event) {
    let category = (eve.target as HTMLSelectElement).value
    // console.log(category)
    this.selectedCategory = category
  }
}


