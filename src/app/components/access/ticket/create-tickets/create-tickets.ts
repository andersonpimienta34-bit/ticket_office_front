import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { TableModule } from 'primeng/table';

import { TicketService } from '../../../../services/access/ticket';
import { CustomerService } from '../../../../services/accounts/customer';
import { TicketI } from '../../../../models/access/ticket';
import { CustomerResponseI } from '../../../../models/accounts/customer';
import { ShowResponseI } from '../../../../models/schedule/show';
import { SeatResponseI } from '../../../../models/schedule/seat';
import { ShowService } from '../../../../services/schedule/show';
import { SeatService } from '../../../../services/schedule/seat';

@Component({
  selector: 'app-create-tickets',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
    TableModule,
  ],
  templateUrl: './create-tickets.html',
  providers: [MessageService],
})
export class CreateTickets implements OnInit {
  form: FormGroup;
  loading = false;

  customers: CustomerResponseI[] = [];
  shows: ShowResponseI[] = [];
  seats: SeatResponseI[] = [];
  availableSeats: SeatResponseI[] = [];
  selectedShowId: number | null = null;
  selectedSeatId: number | null = null;

  ticketStatusOptions = [
    { label: 'Reservado', value: 'reserved' },
    { label: 'Pagado', value: 'paid' },
    { label: 'Cancelado', value: 'cancelled' },
    { label: 'Usado', value: 'used' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private ticketService: TicketService,
    private customerService: CustomerService,
    private showService: ShowService,
    private seatService: SeatService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      customer_id: [null, Validators.required],
      show_id: [null, Validators.required],
      seat_id: [null, Validators.required],
      ticket_code: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      ticket_status: ['reserved', Validators.required],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
    this.loadShows();
    this.loadSeats();
  }

  loadCustomers(): void {
    this.customerService.getActiveCustomers().subscribe({
      next: (customers) => (this.customers = customers),
      error: (err) => console.error('Error loading customers:', err),
    });
  }

  loadShows(): void {
    // Ajusta al método real de tu ShowService
    this.showService.getAllShows().subscribe({
      next: (shows) => (this.shows = shows),
      error: (err) => console.error('Error loading shows:', err),
    });
  }

  loadSeats(): void {
    // Ajusta al método real de tu SeatService
    this.seatService.getAllSeats().subscribe({
      next: (seats) => {
        this.seats = seats;
        this.filterSeatsByShow();
      },
      error: (err) => console.error('Error loading seats:', err),
    });
  }

  onShowChange(showId: number | null): void {
    this.selectedShowId = showId;
    this.selectedSeatId = null;
    this.form.get('seat_id')?.setValue(null);
    this.filterSeatsByShow();
  }

  filterSeatsByShow(): void {
    if (!this.selectedShowId) {
      this.availableSeats = [];
      return;
    }

    this.availableSeats = this.seats.filter(
      (s) =>
        s.show.id === this.selectedShowId &&
        s.status === 'active' &&
        s.seat_status === 'available'
    );
  }

  selectSeat(seat: SeatResponseI): void {
    this.selectedSeatId = seat.id;
    this.form.get('seat_id')?.setValue(seat.id);
  }

  isSeatSelected(seat: SeatResponseI): boolean {
    return this.selectedSeatId === seat.id;
  }

  submit(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete los campos requeridos correctamente',
      });
      return;
    }

    if (!this.selectedSeatId) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Debe seleccionar un asiento disponible',
      });
      return;
    }

    this.loading = true;
    const payload: TicketI = this.form.value;

    this.ticketService.create(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Ticket creado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/tickets']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating ticket:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear el ticket',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/tickets']);
  }

  private markFormGroupTouched(): void {
    Object.values(this.form.controls).forEach((control) =>
      control.markAsTouched()
    );
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return 'Este campo es requerido';
      if (field.errors['min']) return 'Debe ser mayor a 0';
      if (field.errors['minlength'])
        return `Debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
    }
    return '';
  }
}
