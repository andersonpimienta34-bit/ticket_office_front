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
import { EventI, EventResponseI } from '../../models/setup/event';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private baseUrl = 'http://localhost:8000/api/events';
  private eventsSubject = new BehaviorSubject<EventResponseI[]>([]);
  public events$ = this.eventsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllEvents(): Observable<EventResponseI[]> {
    return this.http
      .get<EventResponseI[] | PaginatedResponse<EventResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((events) => this.eventsSubject.next(events)),
        catchError((error) => {
          console.error('Error fetching events:', error);
          return throwError(() => error);
        })
      );
  }

  // Solo eventos activos (por si luego los necesitas en otros módulos)
  getActiveEvents(): Observable<EventResponseI[]> {
    return this.getAllEvents().pipe(
      map((events) => events.filter((e) => e.status === 'active'))
    );
  }

  getEventById(id: number): Observable<EventResponseI> {
    return this.http.get<EventResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching event:', error);
        return throwError(() => error);
      })
    );
  }

  createEvent(event: EventI): Observable<EventResponseI> {
    return this.http.post<EventResponseI>(`${this.baseUrl}/`, event).pipe(
      tap(() => this.refreshEvents()),
      catchError((error) => {
        console.error('Error creating event:', error);
        return throwError(() => error);
      })
    );
  }

  updateEvent(id: number, event: Partial<EventI>): Observable<EventResponseI> {
    return this.http.put<EventResponseI>(`${this.baseUrl}/${id}/`, event).pipe(
      tap(() => this.refreshEvents()),
      catchError((error) => {
        console.error('Error updating event:', error);
        return throwError(() => error);
      })
    );
  }

  partialUpdateEvent(
    id: number,
    event: Partial<EventI>
  ): Observable<EventResponseI> {
    return this.http
      .patch<EventResponseI>(`${this.baseUrl}/${id}/`, event)
      .pipe(
        tap(() => this.refreshEvents()),
        catchError((error) => {
          console.error('Error partially updating event:', error);
          return throwError(() => error);
        })
      );
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshEvents()),
      catchError((error) => {
        console.error('Error deleting event:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocalEvents(events: EventResponseI[]): void {
    this.eventsSubject.next(events);
  }

  refreshEvents(): void {
    this.getAllEvents().subscribe({
      next: (events) => this.eventsSubject.next(events),
      error: (err) => console.error('Error refreshing events:', err),
    });
  }
}
