import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { TableModule } from 'primeng/table';

import { TicketService } from '../../../../services/access/ticket';
import { CustomerService } from '../../../../services/accounts/customer';
import { ShowService } from '../../../../services/schedule/show';
import { SeatService } from '../../../../services/schedule/seat';

import { TicketI, TicketResponseI } from '../../../../models/access/ticket';
import { CustomerResponseI } from '../../../../models/accounts/customer';
import { ShowResponseI } from '../../../../models/schedule/show';
import { SeatResponseI } from '../../../../models/schedule/seat';

@Component({
  selector: 'app-update-tickets',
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
  templateUrl: './update-tickets.html',
  providers: [MessageService],
})
export class UpdateTickets implements OnInit {
  form: FormGroup;
  loading = false;
  ticketId = 0;

  customers: CustomerResponseI[] = [];
  shows: ShowResponseI[] = [];
  seats: SeatResponseI[] = [];
  availableSeats: SeatResponseI[] = [];
  selectedShowId: number | null = null;
  selectedSeatId: number | null = null;

  currentTicket: TicketResponseI | null = null;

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
    private route: ActivatedRoute,
    private ticketService: TicketService,
    private customerService: CustomerService,
    private showService: ShowService,
    private seatService: SeatService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      customer_id: [null, Validators.required],
      show_id: [{ value: null, disabled: true }, Validators.required],
      seat_id: [null, Validators.required],
      ticket_code: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      ticket_status: ['reserved', Validators.required],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.ticketId = parseInt(idParam, 10);
      this.loadBaseData();
    }
  }

  loadBaseData(): void {
    this.loading = true;

    this.customerService.getActiveCustomers().subscribe({
      next: (customers) => (this.customers = customers),
      error: (err) => console.error('Error loading customers:', err),
    });

    this.showService.getAllShows().subscribe({
      next: (shows) => (this.shows = shows),
      error: (err) => console.error('Error loading shows:', err),
    });

    this.seatService.getAllSeats().subscribe({
      next: (seats) => {
        this.seats = seats;
        this.loadTicket();
      },
      error: (err) => {
        console.error('Error loading seats:', err);
        this.loadTicket(); // igual intentamos cargar ticket
      },
    });
  }

  loadTicket(): void {
    this.ticketService.getById(this.ticketId).subscribe({
      next: (ticket) => {
        this.currentTicket = ticket;
        this.selectedShowId = ticket.show.id;
        this.selectedSeatId = ticket.seat.id;

        this.form.patchValue({
          customer_id: ticket.customer.id,
          show_id: ticket.show.id,
          seat_id: ticket.seat.id,
          ticket_code: ticket.ticket_code,
          price: ticket.price,
          ticket_status: ticket.ticket_status,
          status: ticket.status,
        });

        this.filterSeatsByShow();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading ticket:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el ticket',
        });
        this.loading = false;
      },
    });
  }

  filterSeatsByShow(): void {
    if (!this.selectedShowId) {
      this.availableSeats = [];
      return;
    }

    const currentSeatId = this.currentTicket?.seat.id;

    this.availableSeats = this.seats.filter((s) => {
      const sameShow = s.show.id === this.selectedShowId;
      const isCurrentSeat = currentSeatId && s.id === currentSeatId;
      const isAvailable =
        s.status === 'active' && s.seat_status === 'available';

      return sameShow && (isAvailable || isCurrentSeat);
    });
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
        detail: 'Debe seleccionar un asiento',
      });
      return;
    }

    this.loading = true;
    const raw = this.form.getRawValue(); // incluye show_id deshabilitado
    const payload: Partial<TicketI> = {
      customer_id: raw.customer_id,
      seat_id: raw.seat_id,
      ticket_code: raw.ticket_code,
      price: raw.price,
      ticket_status: raw.ticket_status,
      status: raw.status,
      // show_id NO se cambia
    };

    this.ticketService.update(this.ticketId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Ticket actualizado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/tickets']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating ticket:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el ticket',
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
