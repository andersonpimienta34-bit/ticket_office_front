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
import {
  PromotionI,
  PromotionResponseI,
} from '../../models/access/promotion';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class PromotionService {
  private baseUrl = 'http://localhost:8000/api/promotions';
  private dataSubject = new BehaviorSubject<PromotionResponseI[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<PromotionResponseI[]> {
    return this.http
      .get<PromotionResponseI[] | PaginatedResponse<PromotionResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((promotions) => this.dataSubject.next(promotions)),
        catchError((error) => {
          console.error('Error fetching promotions:', error);
          return throwError(() => error);
        })
      );
  }

  // Solo activas (para TicketPromotion luego)
  getActive(): Observable<PromotionResponseI[]> {
    return this.getAll().pipe(
      map((promos) => promos.filter((p) => p.status === 'active'))
    );
  }

  getById(id: number): Observable<PromotionResponseI> {
    return this.http.get<PromotionResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching promotion:', error);
        return throwError(() => error);
      })
    );
  }

  create(promotion: PromotionI): Observable<PromotionResponseI> {
    return this.http.post<PromotionResponseI>(`${this.baseUrl}/`, promotion).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error creating promotion:', error);
        return throwError(() => error);
      })
    );
  }

  update(
    id: number,
    promotion: Partial<PromotionI>
  ): Observable<PromotionResponseI> {
    return this.http
      .put<PromotionResponseI>(`${this.baseUrl}/${id}/`, promotion)
      .pipe(
        tap(() => this.refresh()),
        catchError((error) => {
          console.error('Error updating promotion:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdate(
    id: number,
    promotion: Partial<PromotionI>
  ): Observable<PromotionResponseI> {
    return this.http
      .patch<PromotionResponseI>(`${this.baseUrl}/${id}/`, promotion)
      .pipe(
        tap(() => this.refresh()),
        catchError((error) => {
          console.error('Error partially updating promotion:', error);
          return throwError(() => error);
        })
      );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error deleting promotion:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocal(promotions: PromotionResponseI[]): void {
    this.dataSubject.next(promotions);
  }

  refresh(): void {
    this.getAll().subscribe({
      next: (promotions) => this.dataSubject.next(promotions),
      error: (err) => console.error('Error refreshing promotions:', err),
    });
  }
}
