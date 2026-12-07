import { inject, Service } from '@angular/core';
import { Product as ProductModel } from '../models/product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Service()
export class Product {
    private http = inject(HttpClient);

    fetchProducts(): Observable<ProductModel[]>{
        return this.http.get<ProductModel[]>(`${environment.apiUrl}/products`);
    }

    fetchProductById(id: number): Observable<ProductModel>{
        return this.http.get<ProductModel>(`${environment.apiUrl}/products/${id}`);
    }
}
