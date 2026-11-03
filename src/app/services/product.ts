import { inject, Service } from '@angular/core';
import { Product as ProductModel } from '../models/product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class Product {
    private http = inject(HttpClient);

    fetchProducts(): Observable<ProductModel[]>{
        return this.http.get<ProductModel[]>('http://127.0.0.1:3000/products');
    }

    fetchProductById(id: number): Observable<ProductModel>{
        return this.http.get<ProductModel>('http://127.0.0.1:3000/products/' + id);
    }
}
