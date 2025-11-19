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

import { ShowService } from '../../../../services/schedule/show';
import { EventService } from '../../../../services/setup/event';
import { VenueService } from '../../../../services/setup/venue';
import { ShowI } from '../../../../models/schedule/show';
import { EventResponseI } from '../../../../models/setup/event';
import { VenueResponseI } from '../../../../models/setup/venue';

@Component({
  selector: 'app-create-shows',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-shows.html',
  providers: [MessageService],
})
export class CreateShows implements OnInit {
  form: FormGroup;
  loading = false;

  eventList: EventResponseI[] = [];
  venueList: VenueResponseI[] = [];

  statusOptions = [
    { label: 'Programada', value: 'scheduled' },
    { label: 'En curso', value: 'ongoing' },
    { label: 'Finalizada', value: 'finished' },
    { label: 'Cancelada', value: 'cancelled' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private showService: ShowService,
    private eventService: EventService,
    private venueService: VenueService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      event_id: [null, Validators.required],
      venue_id: [null, Validators.required],
      show_datetime: ['', Validators.required],
      base_price: [0, [Validators.required, Validators.min(0)]],
      status: ['scheduled', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadSelectData();
  }

  loadSelectData(): void {
    this.eventService.getActiveEvents().subscribe({
      next: (events) => (this.eventList = events),
      error: (err) => console.error('Error loading events:', err),
    });

    this.venueService.getActiveVenues().subscribe({
      next: (venues) => (this.venueList = venues),
      error: (err) => console.error('Error loading venues:', err),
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

    // input datetime-local => agregamos ":00" si hace falta segundos
    const value = { ...this.form.value };
    if (value.show_datetime && value.show_datetime.length === 16) {
      value.show_datetime = value.show_datetime + ':00';
    }

    const payload: ShowI = value;

    this.showService.createShow(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Función creada correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/shows']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating show:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear la función',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/shows']);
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
      if (field.errors['min']) return 'Debe ser un valor válido';
    }
    return '';
  }
}
