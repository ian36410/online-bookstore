import { inject, Service } from '@angular/core';
import { Product as ProductModel } from '../models/product';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Service()
export class Product {
    private http = inject(HttpClient);

    fetchProducts(keyword = ''): Observable<ProductModel[]>{
        let params = new HttpParams();
        if(keyword){
            const literalKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            params = params.set('name_like', literalKeyword);
        }

        return this.http.get<ProductModel[]>(`${environment.apiUrl}/products`, {params});
    }

    fetchProductById(id: number): Observable<ProductModel>{
        return this.http.get<ProductModel>(`${environment.apiUrl}/products/${id}`);
    }
}
