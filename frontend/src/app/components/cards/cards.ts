import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SearchService } from '../../services/search';
import { SearchFilterPipe } from '../../pipes/search-filter-pipe';
import { CartItem } from '../../../Models/Cart-item';
import { CartService } from '../../services/cart';
import { LoginService } from '../../services/login';
import { ProductService, Product } from '../../services/product';
import { Router, RouterLink } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-cards',
  imports: [CommonModule, SearchFilterPipe, RouterLink],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards implements OnInit {
  selectedCategory = '';
  products: Product[] = [];
  cart: { [productId: string]: number } = {};
  cartId: string | null = null;
  isLoggedIn: boolean = false;

  constructor(
    private searchService: SearchService,
    private cartService: CartService,
    private loginService: LoginService,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.searchService.currentCategory.subscribe(category => {
      this.selectedCategory = category;
    });

    this.loginService.getLoginStatus().subscribe(status => {
      this.isLoggedIn = status;
    });

    const userId = this.loginService.getCurrentUserId();

    this.cartService.getCart(userId).subscribe(data => {
      if (data.length > 0) {
        this.cartId = data[0]._id;
        data[0].items.forEach(item => {
          this.cart[item.productId] = item.quantity;
        });
      }
    });

    this.productService.getProducts().subscribe(products => {
      this.products = products;
    });
  }

  scrollLeft(carousel: HTMLElement) {
    carousel.scrollBy({ left: -900, behavior: 'smooth' });
  }

  scrollRight(carousel: HTMLElement) {
    carousel.scrollBy({ left: 900, behavior: 'smooth' });
  }

  addToCart(product: Product) {
    const userId = this.loginService.getCurrentUserId();
    this.cart[product._id] = 1;
    this.cartService.addToCart(userId, product._id, 1).subscribe({
      next: () => console.log('Item added to cart'),
      error: err => console.error('Error adding to cart:', err)
    });
  }

  increaseQuantity(product: Product) {
    const userId = this.loginService.getCurrentUserId();
    this.cart[product._id]++;
    this.cartService.addToCart(userId, product._id, this.cart[product._id]).subscribe({
      next: () => console.log('Quantity increased'),
      error: err => console.error('Error increasing quantity:', err)
    });
  }

  decreaseQuantity(product: Product) {
    const userId = this.loginService.getCurrentUserId();
    if (this.cart[product._id] > 1) {
      this.cart[product._id]--;
      this.cartService.addToCart(userId, product._id, this.cart[product._id]).subscribe({
        next: () => console.log('Quantity decreased'),
        error: err => console.error('Error decreasing quantity:', err)
      });
    } else {
      this.removeFromCart(product);
    }
  }

  removeFromCart(product: Product) {
    const userId = this.loginService.getCurrentUserId();
    this.cartService.removeItem(product._id, userId).subscribe({
      next: () => {
        delete this.cart[product._id];
        console.log('Item removed from cart');
      },
      error: err => console.error('Error removing item:', err)
    });
  }

  isInCart(product: Product): boolean {
    return this.cart.hasOwnProperty(product._id);
  }

  getQuantity(product: Product): number {
    return this.cart[product._id] || 0;
  }

  loginmodal(): void {
    const modal = document.getElementById('loginModal');
    if (modal) {
      const bsModal = new bootstrap.Modal(modal);
      bsModal.show();
    }
  }
}
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { SearchService } from '../../services/search';
// import { SearchFilterPipe } from '../../pipes/search-filter-pipe';
// import { CartItem } from '../../../Models/Cart-item';
// import { CartService } from '../../services/cart';
// import { LoginService } from '../../services/login';
// import { ProductService, Product } from '../../services/product';
// import { Router, RouterLink } from '@angular/router';

// declare var bootstrap: any;

// @Component({
//   selector: 'app-cards',
//   imports: [CommonModule, SearchFilterPipe, RouterLink],
//   templateUrl: './cards.html',
//   styleUrls: ['./cards.css'] // ✅ corrected from styleUrl to styleUrls
// })
// export class Cards implements OnInit {
//   selectedCategory = '';
//   products: Product[] = [];
//   cart: { [productId: string]: number } = {};
//   cartId: string | null = null;
//   isLoggedIn: boolean = false;
//   isCartLoaded: boolean = false;

//   constructor(
//     private searchService: SearchService,
//     private cartService: CartService,
//     private loginService: LoginService,
//     private productService: ProductService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.searchService.currentCategory.subscribe(category => {
//       this.selectedCategory = category;
//     });

//     this.loginService.getLoginStatus().subscribe(status => {
//       this.isLoggedIn = status;

//       if (this.isLoggedIn) {
//         const userId = this.loginService.getCurrentUserId();
//         this.cartService.getCart(userId).subscribe(data => {
//           if (data.length > 0) {
//             this.cartId = data[0]._id;
//             data[0].items.forEach(item => {
//               this.cart[item.productId] = item.quantity;
//             });
//           }
//           this.isCartLoaded = true;
//         });
//       } else {
//         this.isCartLoaded = true;
//       }
//     });

//     this.productService.getProducts().subscribe(products => {
//       this.products = products;
//     });
//   }

//   scrollLeft(carousel: HTMLElement): void {
//     carousel.scrollBy({ left: -900, behavior: 'smooth' });
//   }

//   scrollRight(carousel: HTMLElement): void {
//     carousel.scrollBy({ left: 900, behavior: 'smooth' });
//   }

//   addToCart(product: Product): void {
//     const userId = this.loginService.getCurrentUserId();
//     this.cart[product._id] = 1;
//     this.cartService.addToCart(userId, product._id, 1).subscribe({
//       next: () => console.log('Item added to cart'),
//       error: err => console.error('Error adding to cart:', err)
//     });
//   }

//   increaseQuantity(product: Product): void {
//     const userId = this.loginService.getCurrentUserId();
//     const newQty = (this.cart[product._id] || 0) + 1;
//     this.cart[product._id] = newQty;
//     this.cartService.updateCart(userId, product._id, newQty).subscribe({
//       next: () => console.log('Quantity increased'),
//       error: err => console.error('Error increasing quantity:', err)
//     });
//   }

//   decreaseQuantity(product: Product): void {
//     const userId = this.loginService.getCurrentUserId();
//     const currentQty = this.cart[product._id];
//     if (currentQty > 1) {
//       const newQty = currentQty - 1;
//       this.cart[product._id] = newQty;
//       this.cartService.updateCart(userId, product._id, newQty).subscribe({
//         next: () => console.log('Quantity decreased'),
//         error: err => console.error('Error decreasing quantity:', err)
//       });
//     } else {
//       this.removeFromCart(product);
//     }
//   }

//   removeFromCart(product: Product): void {
//     const userId = this.loginService.getCurrentUserId();
//     this.cartService.removeItem(product._id, userId).subscribe({
//       next: () => {
//         delete this.cart[product._id];
//         console.log('Item removed from cart');
//       },
//       error: err => console.error('Error removing item:', err)
//     });
//   }

//   isInCart(product: Product): boolean {
//     return this.isLoggedIn && this.cart[product._id] > 0;
//   }

//   getQuantity(product: Product): number {
//     return this.cart[product._id] || 0;
//   }

//   loginmodal(): void {
//     const modal = document.getElementById('loginModal');
//     if (modal) {
//       const bsModal = new bootstrap.Modal(modal);
//       bsModal.show();
//     }
//   }
// }
