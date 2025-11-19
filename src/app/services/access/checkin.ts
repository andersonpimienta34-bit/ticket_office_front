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
  CheckinI,
  CheckinResponseI,
} from '../../models/access/checkin';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class CheckinService {
  private baseUrl = 'http://localhost:8000/api/checkins';
  private dataSubject = new BehaviorSubject<CheckinResponseI[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<CheckinResponseI[]> {
    return this.http
      .get<CheckinResponseI[] | PaginatedResponse<CheckinResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((items) => this.dataSubject.next(items)),
        catchError((error) => {
          console.error('Error fetching checkins:', error);
          return throwError(() => error);
        })
      );
  }

  getById(id: number): Observable<CheckinResponseI> {
    return this.http.get<CheckinResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching checkin:', error);
        return throwError(() => error);
      })
    );
  }

  create(payload: CheckinI): Observable<CheckinResponseI> {
    return this.http.post<CheckinResponseI>(`${this.baseUrl}/`, payload).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error creating checkin:', error);
        return throwError(() => error);
      })
    );
  }

  update(id: number, payload: Partial<CheckinI>): Observable<CheckinResponseI> {
    return this.http.put<CheckinResponseI>(`${this.baseUrl}/${id}/`, payload).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error updating checkin:', error);
        return throwError(() => error);
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refresh()),
      catchError((error) => {
        console.error('Error deleting checkin:', error);
        return throwError(() => error);
      })
    );
  }

  refresh(): void {
    this.getAll().subscribe({
      next: (data) => this.dataSubject.next(data),
      error: (err) => console.error('Error refreshing checkins:', err),
    });
  }
}
