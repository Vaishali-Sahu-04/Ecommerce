import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private categorySource = new BehaviorSubject<string>('');
  currentCategory = this.categorySource.asObservable();

  updateCategory(category: string) {
    this.categorySource.next(category);
  }
}

