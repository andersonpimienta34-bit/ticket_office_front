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

import { TicketI, TicketResponseI } from '../../models/access/ticket';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private baseUrl = 'http://localhost:8000/api/tickets';
  private dataSubject = new BehaviorSubject<TicketResponseI[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<TicketResponseI[]> {
    return this.http
      .get<TicketResponseI[] | PaginatedResponse<TicketResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((tickets) => this.dataSubject.next(tickets)),
        catchError((error) => {
          console.error('Error fetching tickets:', error);
          return throwError(() => error);
        })
      );
  }

  getById(id: number): Observable<TicketResponseI> {
    return this.http.get<TicketResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching ticket:', error);
        return throwError(() => error);
      })
    );
  }

  create(ticket: TicketI): Observable<TicketResponseI> {
    return this.http.post<TicketResponseI>(`${this.baseUrl}/`, ticket).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error creating ticket:', error);
        return throwError(() => error);
      })
    );
  }

  update(id: number, ticket: Partial<TicketI>): Observable<TicketResponseI> {
    return this.http.put<TicketResponseI>(`${this.baseUrl}/${id}/`, ticket).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error updating ticket:', error);
        return throwError(() => error);
      })
    );
  }

  partialUpdate(
    id: number,
    ticket: Partial<TicketI>
  ): Observable<TicketResponseI> {
    return this.http.patch<TicketResponseI>(`${this.baseUrl}/${id}/`, ticket).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error partially updating ticket:', error);
        return throwError(() => error);
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error deleting ticket:', error);
        return throwError(() => error);
      })
    );
  }

  refresh(): void {
    this.getAll().subscribe({
      next: (data) => this.dataSubject.next(data),
      error: (err) => console.error('Error refreshing tickets:', err),
    });
  }
}
