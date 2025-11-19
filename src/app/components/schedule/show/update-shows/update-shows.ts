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

import { ShowService } from '../../../../services/schedule/show';
import { EventService } from '../../../../services/setup/event';
import { VenueService } from '../../../../services/setup/venue';
import { ShowI } from '../../../../models/schedule/show';
import { EventResponseI } from '../../../../models/setup/event';
import { VenueResponseI } from '../../../../models/setup/venue';

@Component({
  selector: 'app-update-shows',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-shows.html',
  providers: [MessageService],
})
export class UpdateShows implements OnInit {
  form: FormGroup;
  loading = false;
  showId = 0;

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
    private route: ActivatedRoute,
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
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.showId = parseInt(idParam, 10);
      this.loadSelectData();
      this.loadShow();
    }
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

  loadShow(): void {
    this.loading = true;
    this.showService.getShowById(this.showId).subscribe({
      next: (show) => {
        // convertir "YYYY-MM-DDTHH:MM:SS" -> "YYYY-MM-DDTHH:MM" para el input
        let dt = show.show_datetime;
        if (dt && dt.length >= 16) {
          dt = dt.substring(0, 16);
        }

        this.form.patchValue({
          event_id: show.event?.id ?? null,
          venue_id: show.venue?.id ?? null,
          show_datetime: dt,
          base_price: show.base_price,
          status: show.status,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading show:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la función',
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
    const value = { ...this.form.value };
    if (value.show_datetime && value.show_datetime.length === 16) {
      value.show_datetime = value.show_datetime + ':00';
    }

    const payload: Partial<ShowI> = value;

    this.showService.updateShow(this.showId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Función actualizada correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/shows']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating show:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar la función',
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
