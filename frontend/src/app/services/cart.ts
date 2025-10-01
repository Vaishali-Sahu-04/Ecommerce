// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Cart } from '../../Models/Cart';

// @Injectable({
//   providedIn: 'root'
// })
// export class CartService {
//   private baseUrl = 'http://localhost:3000/carts';

//   constructor(private http: HttpClient) {}

//   getCart(username: string): Observable<Cart[]> {
//     return this.http.get<Cart[]>(`${this.baseUrl}?username=${username}`);
//   }

//   updateCart(cartId: number, cart: Cart): Observable<Cart> {
//     return this.http.put<Cart>(`${this.baseUrl}/${cartId}`, cart);
//   }

//   addCart(cart: Cart): Observable<Cart> {
//     return this.http.post<Cart>(this.baseUrl, cart);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../../Models/Cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'http://localhost:3000/api/carts';

  constructor(private http: HttpClient) {}

   addToCart(userId: string, productId: string, quantity: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/add`, { userId, productId, quantity });
  }

  // Get cart by userId
  getCart(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/getAllCarts/${userId}`);
  }

  // Remove specific item from cart
  removeItem(productId: string, userId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/remove/${productId}`, {
      body: { userId }
    });
  }

  // Clear entire cart for a user
  clearCart(userId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/clear/${userId}`);
  }

  updateCart(userId: string, productId: string, quantity: number): Observable<any> {
  return this.http.put(`${this.baseUrl}/updateCart`, {
    userId,
    productId,
    quantity
  });
}


}
