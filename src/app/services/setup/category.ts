import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  Observable,
  BehaviorSubject,
  tap,
  catchError,
  throwError,
} from 'rxjs';
import { map } from 'rxjs/operators';
import { CategoryI, CategoryResponseI } from '../../models/setup/category';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private baseUrl = 'http://localhost:8000/api/categories';
  private categoriesSubject = new BehaviorSubject<CategoryResponseI[]>([]);
  public categories$ = this.categoriesSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Soporta backend con paginación (results) o sin paginación (array directo)
  getAllCategories(): Observable<CategoryResponseI[]> {
    return this.http
      .get<CategoryResponseI[] | PaginatedResponse<CategoryResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => {
          if (Array.isArray(resp)) {
            return resp;
          }
          return resp.results;
        }),
        tap((categories) => this.categoriesSubject.next(categories)),
        catchError((error) => {
          console.error('Error fetching categories:', error);
          return throwError(() => error);
        })
      );
  }

  // Solo categorías activas (para selects en otros modelos)
  getActiveCategories(): Observable<CategoryResponseI[]> {
    return this.getAllCategories().pipe(
      map((categories) => categories.filter((c) => c.status === 'active'))
    );
  }

  getCategoryById(id: number): Observable<CategoryResponseI> {
    return this.http
      .get<CategoryResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError((error) => {
          console.error('Error fetching category:', error);
          return throwError(() => error);
        })
      );
  }

  createCategory(category: CategoryI): Observable<CategoryResponseI> {
    return this.http
      .post<CategoryResponseI>(`${this.baseUrl}/`, category)
      .pipe(
        tap(() => this.refreshCategories()),
        catchError((error) => {
          console.error('Error creating category:', error);
          return throwError(() => error);
        })
      );
  }

  updateCategory(
    id: number,
    category: Partial<CategoryI>
  ): Observable<CategoryResponseI> {
    return this.http
      .put<CategoryResponseI>(`${this.baseUrl}/${id}/`, category)
      .pipe(
        tap(() => this.refreshCategories()),
        catchError((error) => {
          console.error('Error updating category:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateCategory(
    id: number,
    category: Partial<CategoryI>
  ): Observable<CategoryResponseI> {
    return this.http
      .patch<CategoryResponseI>(`${this.baseUrl}/${id}/`, category)
      .pipe(
        tap(() => this.refreshCategories()),
        catchError((error) => {
          console.error('Error partially updating category:', error);
          return throwError(() => error);
        })
      );
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshCategories()),
      catchError((error) => {
        console.error('Error deleting category:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocalCategories(categories: CategoryResponseI[]): void {
    this.categoriesSubject.next(categories);
  }

  refreshCategories(): void {
    this.getAllCategories().subscribe({
      next: (categories) => this.categoriesSubject.next(categories),
      error: (err) =>
        console.error('Error refreshing categories:', err),
    });
  }
}
