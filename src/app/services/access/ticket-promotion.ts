import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  tap,
  throwError,
} from 'rxjs';

import {
  TicketPromotionI,
  TicketPromotionResponseI,
} from '../../models/access/ticket-promotion';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class TicketPromotionService {
  private baseUrl = 'http://localhost:8000/api/ticket-promotions';
  private dataSubject = new BehaviorSubject<TicketPromotionResponseI[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<TicketPromotionResponseI[]> {
    return this.http
      .get<
        TicketPromotionResponseI[] | PaginatedResponse<TicketPromotionResponseI>
      >(`${this.baseUrl}/`)
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((items) => this.dataSubject.next(items)),
        catchError((error) => {
          console.error('Error fetching ticket promotions:', error);
          return throwError(() => error);
        })
      );
  }

  getById(id: number): Observable<TicketPromotionResponseI> {
    return this.http
      .get<TicketPromotionResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError((error) => {
          console.error('Error fetching ticket promotion:', error);
          return throwError(() => error);
        })
      );
  }

  create(payload: TicketPromotionI): Observable<TicketPromotionResponseI> {
    return this.http
      .post<TicketPromotionResponseI>(`${this.baseUrl}/`, payload)
      .pipe(
        tap(() => this.refresh()),
        catchError((error) => {
          console.error('Error creating ticket promotion:', error);
          return throwError(() => error);
        })
      );
  }

  update(
    id: number,
    payload: Partial<TicketPromotionI>
  ): Observable<TicketPromotionResponseI> {
    return this.http
      .put<TicketPromotionResponseI>(`${this.baseUrl}/${id}/`, payload)
      .pipe(
        tap(() => this.refresh()),
        catchError((error) => {
          console.error('Error updating ticket promotion:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdate(
    id: number,
    payload: Partial<TicketPromotionI>
  ): Observable<TicketPromotionResponseI> {
    return this.http
      .patch<TicketPromotionResponseI>(`${this.baseUrl}/${id}/`, payload)
      .pipe(
        tap(() => this.refresh()),
        catchError((error) => {
          console.error('Error partially updating ticket promotion:', error);
          return throwError(() => error);
        })
      );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error deleting ticket promotion:', error);
        return throwError(() => error);
      })
    );
  }

  refresh(): void {
    this.getAll().subscribe({
      next: (data) => this.dataSubject.next(data),
      error: (err) =>
        console.error('Error refreshing ticket promotions:', err),
    });
  }
}
