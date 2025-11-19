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
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';

import { SeatService } from '../../../../services/schedule/seat';
import { ShowService } from '../../../../services/schedule/show';
import { SeatI } from '../../../../models/schedule/seat';
import { ShowResponseI } from '../../../../models/schedule/show';

@Component({
  selector: 'app-create-seats',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-seats.html',
  providers: [MessageService],
})
export class CreateSeats implements OnInit {
  form: FormGroup;
  loading = false;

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
    this.loadShows();
  }

  loadShows(): void {
    this.showService.getAllShows().subscribe({
      next: (shows) => (this.showList = shows),
      error: (err) => console.error('Error loading shows:', err),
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
    const payload: SeatI = this.form.value;

    this.seatService.createSeat(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Asiento creado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/seats']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating seat:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear el asiento',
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
