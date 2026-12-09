import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../model/productInterface';

@Pipe({
  name: 'filterpipe'
})

export class FilterpipePipe implements PipeTransform {

  transform(value: Iproduct[], searchValue: string, selectedCategory: string) {
    if (!searchValue && !selectedCategory) {
      return value
    }
    if (searchValue && !selectedCategory) {
      value = value.filter(p => p.name.toLowerCase().includes(searchValue.toLowerCase()))
      return value
    }
    if (!searchValue && selectedCategory) {
      value = value.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase())
      return value
    }
    else {
      value = value.filter(p => p.name.toLowerCase().includes(searchValue.toLowerCase()) && p.category.toLowerCase() === selectedCategory.toLowerCase())
      // console.log(value)
      return value
    }


  }

}
