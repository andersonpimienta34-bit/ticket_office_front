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
import { PaymentI, PaymentResponseI } from '../../models/accounts/payment';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  private baseUrl = 'http://localhost:8000/api/payments';
  private dataSubject = new BehaviorSubject<PaymentResponseI[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<PaymentResponseI[]> {
    return this.http
      .get<PaymentResponseI[] | PaginatedResponse<PaymentResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((payments) => this.dataSubject.next(payments)),
        catchError((error) => {
          console.error('Error fetching payments:', error);
          return throwError(() => error);
        })
      );
  }

  getById(id: number): Observable<PaymentResponseI> {
    return this.http.get<PaymentResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching payment:', error);
        return throwError(() => error);
      })
    );
  }

  create(payment: PaymentI): Observable<PaymentResponseI> {
    return this.http.post<PaymentResponseI>(`${this.baseUrl}/`, payment).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error creating payment:', error);
        return throwError(() => error);
      })
    );
  }

  update(id: number, payment: Partial<PaymentI>): Observable<PaymentResponseI> {
    return this.http.put<PaymentResponseI>(`${this.baseUrl}/${id}/`, payment).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error updating payment:', error);
        return throwError(() => error);
      })
    );
  }

  partialUpdate(
    id: number,
    payment: Partial<PaymentI>
  ): Observable<PaymentResponseI> {
    return this.http
      .patch<PaymentResponseI>(`${this.baseUrl}/${id}/`, payment)
      .pipe(
        tap(() => this.refresh()),
        catchError((error) => {
          console.error('Error partially updating payment:', error);
          return throwError(() => error);
        })
      );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error deleting payment:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocal(payments: PaymentResponseI[]): void {
    this.dataSubject.next(payments);
  }

  refresh(): void {
    this.getAll().subscribe({
      next: (payments) => this.dataSubject.next(payments),
      error: (err) => console.error('Error refreshing payments:', err),
    });
  }
}
