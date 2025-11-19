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
import { CustomerI, CustomerResponseI } from '../../models/accounts/customer';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private baseUrl = 'http://localhost:8000/api/customers';
  private customersSubject = new BehaviorSubject<CustomerResponseI[]>([]);
  public customers$ = this.customersSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllCustomers(): Observable<CustomerResponseI[]> {
    return this.http
      .get<CustomerResponseI[] | PaginatedResponse<CustomerResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((customers) => this.customersSubject.next(customers)),
        catchError((error) => {
          console.error('Error fetching customers:', error);
          return throwError(() => error);
        })
      );
  }

  getActiveCustomers(): Observable<CustomerResponseI[]> {
    return this.getAllCustomers().pipe(
      map((customers) => customers.filter((c) => c.status === 'active'))
    );
  }

  getCustomerById(id: number): Observable<CustomerResponseI> {
    return this.http.get<CustomerResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching customer:', error);
        return throwError(() => error);
      })
    );
  }

  createCustomer(customer: CustomerI): Observable<CustomerResponseI> {
    return this.http.post<CustomerResponseI>(`${this.baseUrl}/`, customer).pipe(
      tap(() => this.refreshCustomers()),
      catchError((error) => {
        console.error('Error creating customer:', error);
        return throwError(() => error);
      })
    );
  }

  updateCustomer(
    id: number,
    customer: Partial<CustomerI>
  ): Observable<CustomerResponseI> {
    return this.http
      .put<CustomerResponseI>(`${this.baseUrl}/${id}/`, customer)
      .pipe(
        tap(() => this.refreshCustomers()),
        catchError((error) => {
          console.error('Error updating customer:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateCustomer(
    id: number,
    customer: Partial<CustomerI>
  ): Observable<CustomerResponseI> {
    return this.http
      .patch<CustomerResponseI>(`${this.baseUrl}/${id}/`, customer)
      .pipe(
        tap(() => this.refreshCustomers()),
        catchError((error) => {
          console.error('Error partially updating customer:', error);
          return throwError(() => error);
        })
      );
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshCustomers()),
      catchError((error) => {
        console.error('Error deleting customer:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocalCustomers(customers: CustomerResponseI[]): void {
    this.customersSubject.next(customers);
  }

  refreshCustomers(): void {
    this.getAllCustomers().subscribe({
      next: (customers) => this.customersSubject.next(customers),
      error: (err) => console.error('Error refreshing customers:', err),
    });
  }
}
