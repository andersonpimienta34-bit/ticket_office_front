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
import { VenueI, VenueResponseI } from '../../models/setup/venue';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class VenueService {
  private baseUrl = 'http://localhost:8000/api/venues';
  private venuesSubject = new BehaviorSubject<VenueResponseI[]>([]);
  public venues$ = this.venuesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllVenues(): Observable<VenueResponseI[]> {
    return this.http
      .get<VenueResponseI[] | PaginatedResponse<VenueResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((venues) => this.venuesSubject.next(venues)),
        catchError((error) => {
          console.error('Error fetching venues:', error);
          return throwError(() => error);
        })
      );
  }

  // Solo venues activos (para selects en otros modelos)
  getActiveVenues(): Observable<VenueResponseI[]> {
    return this.getAllVenues().pipe(
      map((venues) => venues.filter((v) => v.status === 'active'))
    );
  }

  getVenueById(id: number): Observable<VenueResponseI> {
    return this.http.get<VenueResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching venue:', error);
        return throwError(() => error);
      })
    );
  }

  createVenue(venue: VenueI): Observable<VenueResponseI> {
    return this.http.post<VenueResponseI>(`${this.baseUrl}/`, venue).pipe(
      tap(() => this.refreshVenues()),
      catchError((error) => {
        console.error('Error creating venue:', error);
        return throwError(() => error);
      })
    );
  }

  updateVenue(
    id: number,
    venue: Partial<VenueI>
  ): Observable<VenueResponseI> {
    return this.http.put<VenueResponseI>(`${this.baseUrl}/${id}/`, venue).pipe(
      tap(() => this.refreshVenues()),
      catchError((error) => {
        console.error('Error updating venue:', error);
        return throwError(() => error);
      })
    );
  }

  partialUpdateVenue(
    id: number,
    venue: Partial<VenueI>
  ): Observable<VenueResponseI> {
    return this.http
      .patch<VenueResponseI>(`${this.baseUrl}/${id}/`, venue)
      .pipe(
        tap(() => this.refreshVenues()),
        catchError((error) => {
          console.error('Error partially updating venue:', error);
          return throwError(() => error);
        })
      );
  }

  deleteVenue(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshVenues()),
      catchError((error) => {
        console.error('Error deleting venue:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocalVenues(venues: VenueResponseI[]): void {
    this.venuesSubject.next(venues);
  }

  refreshVenues(): void {
    this.getAllVenues().subscribe({
      next: (venues) => this.venuesSubject.next(venues),
      error: (err) => console.error('Error refreshing venues:', err),
    });
  }
}
