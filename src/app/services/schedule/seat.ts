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
import { SeatI, SeatResponseI } from '../../models/schedule/seat';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
    previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root',
})
export class SeatService {
  private baseUrl = 'http://localhost:8000/api/seats';
  private seatsSubject = new BehaviorSubject<SeatResponseI[]>([]);
  public seats$ = this.seatsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllSeats(): Observable<SeatResponseI[]> {
    return this.http
      .get<SeatResponseI[] | PaginatedResponse<SeatResponseI>>(
        `${this.baseUrl}/`
      )
      .pipe(
        map((resp) => (Array.isArray(resp) ? resp : resp.results)),
        tap((seats) => this.seatsSubject.next(seats)),
        catchError((error) => {
          console.error('Error fetching seats:', error);
          return throwError(() => error);
        })
      );
  }

  // Solo asientos activos (para selects en otros modelos)
  getActiveSeats(): Observable<SeatResponseI[]> {
    return this.getAllSeats().pipe(
      map((seats) => seats.filter((s) => s.status === 'active'))
    );
  }

  // Opción útil para Tickets: activos + disponibles
  getAvailableSeats(): Observable<SeatResponseI[]> {
    return this.getAllSeats().pipe(
      map((seats) =>
        seats.filter(
          (s) => s.status === 'active' && s.seat_status === 'available'
        )
      )
    );
  }

  getSeatById(id: number): Observable<SeatResponseI> {
    return this.http.get<SeatResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError((error) => {
        console.error('Error fetching seat:', error);
        return throwError(() => error);
      })
    );
  }

  createSeat(seat: SeatI): Observable<SeatResponseI> {
    return this.http.post<SeatResponseI>(`${this.baseUrl}/`, seat).pipe(
      tap(() => this.refreshSeats()),
      catchError((error) => {
        console.error('Error creating seat:', error);
        return throwError(() => error);
      })
    );
  }

  updateSeat(id: number, seat: Partial<SeatI>): Observable<SeatResponseI> {
    return this.http.put<SeatResponseI>(`${this.baseUrl}/${id}/`, seat).pipe(
      tap(() => this.refreshSeats()),
      catchError((error) => {
        console.error('Error updating seat:', error);
        return throwError(() => error);
      })
    );
  }

  partialUpdateSeat(
    id: number,
    seat: Partial<SeatI>
  ): Observable<SeatResponseI> {
    return this.http
      .patch<SeatResponseI>(`${this.baseUrl}/${id}/`, seat)
      .pipe(
        tap(() => this.refreshSeats()),
        catchError((error) => {
          console.error('Error partially updating seat:', error);
          return throwError(() => error);
        })
      );
  }

  deleteSeat(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshSeats()),
      catchError((error) => {
        console.error('Error deleting seat:', error);
        return throwError(() => error);
      })
    );
  }

  updateLocalSeats(seats: SeatResponseI[]): void {
    this.seatsSubject.next(seats);
  }

  refreshSeats(): void {
    this.getAllSeats().subscribe({
      next: (seats) => this.seatsSubject.next(seats),
      error: (err) => console.error('Error refreshing seats:', err),
    });
  }
}
