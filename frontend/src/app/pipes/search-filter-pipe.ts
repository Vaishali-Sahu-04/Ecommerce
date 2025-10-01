import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter'
})
export class SearchFilterPipe implements PipeTransform {

  transform( products: any[], selectedCategory: string): any[] {
    
    
    if (!products || !selectedCategory || selectedCategory === 'all') {
      return products;
    }

    return products.filter(product =>
      //product.category?.toLowerCase() === selectedCategory.toLowerCase()
      product.category?.toLowerCase().includes(selectedCategory.toLowerCase())
    );

  }

}
