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
import { ShowI, ShowResponseI } from '../../models/schedule/show';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class ShowService {
  private baseUrl = 'http://localhost:8000/api/shows';
  private showsSubject = new BehaviorSubject<ShowResponseI[]>([]);
  public shows$ = this.showsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllShows(): Observable<ShowResponseI[]> {
    return this.http
      .get<ShowResponseI[] | PaginatedResponse<ShowResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((shows) => this.showsSubject.next(shows)),
        catchError((error) => {
          console.error('Error fetching shows:', error);
          return throwError(() => error);
        })
      );
  }

  getShowById(id: number): Observable<ShowResponseI> {
    return this.http.get<ShowResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching show:', error);
        return throwError(() => error);
      })
    );
  }

  createShow(show: ShowI): Observable<ShowResponseI> {
    return this.http.post<ShowResponseI>(`${this.baseUrl}/`, show).pipe(
      tap(() => this.refreshShows()),
      catchError((error) => {
        console.error('Error creating show:', error);
        return throwError(() => error);
      })
    );
  }

  updateShow(id: number, show: Partial<ShowI>): Observable<ShowResponseI> {
    return this.http.put<ShowResponseI>(`${this.baseUrl}/${id}/`, show).pipe(
      tap(() => this.refreshShows()),
      catchError((error) => {
        console.error('Error updating show:', error);
        return throwError(() => error);
      })
    );
  }

  partialUpdateShow(
    id: number,
    show: Partial<ShowI>
  ): Observable<ShowResponseI> {
    return this.http
      .patch<ShowResponseI>(`${this.baseUrl}/${id}/`, show)
      .pipe(
        tap(() => this.refreshShows()),
        catchError((error) => {
          console.error('Error partially updating show:', error);
          return throwError(() => error);
        })
      );
  }

  deleteShow(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshShows()),
      catchError((error) => {
        console.error('Error deleting show:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocalShows(shows: ShowResponseI[]): void {
    this.showsSubject.next(shows);
  }

  refreshShows(): void {
    this.getAllShows().subscribe({
      next: (shows) => this.showsSubject.next(shows),
      error: (err) => console.error('Error refreshing shows:', err),
    });
  }
}
