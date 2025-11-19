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
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';

import { SeatService } from '../../../../services/schedule/seat';
import { ShowService } from '../../../../services/schedule/show';
import { SeatI } from '../../../../models/schedule/seat';
import { ShowResponseI } from '../../../../models/schedule/show';

@Component({
  selector: 'app-update-seats',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-seats.html',
  providers: [MessageService],
})
export class UpdateSeats implements OnInit {
  form: FormGroup;
  loading = false;
  seatId = 0;

  showList: ShowResponseI[] = [];

  seatStatusOptions = [
    { label: 'Disponible', value: 'available' },
    { label: 'Reservado', value: 'reserved' },
    { label: 'Vendido', value: 'sold' },
    { label: 'Bloqueado', value: 'blocked' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private seatService: SeatService,
    private showService: ShowService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      show_id: [null, Validators.required],
      row: ['', [Validators.required, Validators.minLength(1)]],
      number: ['', [Validators.required, Validators.minLength(1)]],
      seat_type: [''],
      base_price_modifier: [0, [Validators.required]],
      seat_status: ['available', Validators.required],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.seatId = parseInt(idParam, 10);
      this.loadShows();
      this.loadSeat();
    }
  }

  loadShows(): void {
    this.showService.getAllShows().subscribe({
      next: (shows) => (this.showList = shows),
      error: (err) => console.error('Error loading shows:', err),
    });
  }

  loadSeat(): void {
    this.loading = true;
    this.seatService.getSeatById(this.seatId).subscribe({
      next: (seat) => {
        this.form.patchValue({
          show_id: seat.show?.id ?? null,
          row: seat.row,
          number: seat.number,
          seat_type: seat.seat_type,
          base_price_modifier: seat.base_price_modifier,
          seat_status: seat.seat_status,
          status: seat.status,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading seat:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el asiento',
        });
        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor completa los campos requeridos correctamente',
      });
      return;
    }

    this.loading = true;
    const payload: Partial<SeatI> = this.form.value;

    this.seatService.updateSeat(this.seatId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Asiento actualizado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/seats']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating seat:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el asiento',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/seats']);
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
      if (field.errors['minlength']) {
        return `Debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
    }
    return '';
  }
}
