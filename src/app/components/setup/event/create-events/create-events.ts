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

import { EventService } from '../../../../services/setup/event';
import { CategoryService } from '../../../../services/setup/category';
import { VenueService } from '../../../../services/setup/venue';
import { EventI } from '../../../../models/setup/event';
import { CategoryResponseI } from '../../../../models/setup/category';
import { VenueResponseI } from '../../../../models/setup/venue';

@Component({
  selector: 'app-create-events',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-events.html',
  providers: [MessageService],
})
export class CreateEvents implements OnInit {
  form: FormGroup;
  loading = false;

  categoryList: CategoryResponseI[] = [];
  venueList: VenueResponseI[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private eventService: EventService,
    private categoryService: CategoryService,
    private venueService: VenueService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      category_id: [null, Validators.required],
      venue_id: [null, Validators.required],
      start_date: ['', Validators.required],
      end_date: [''],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadSelectData();
  }

  loadSelectData(): void {
    this.categoryService.getActiveCategories().subscribe({
      next: (categories) => (this.categoryList = categories),
      error: (err) => console.error('Error loading categories:', err),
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

    const start = this.form.value.start_date;
    const end = this.form.value.end_date;

    if (start && end && end < start) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'La fecha de fin no puede ser anterior a la fecha de inicio',
      });
      return;
    }

    this.loading = true;
    const payload: EventI = this.form.value;

    this.eventService.createEvent(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Evento creado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/events']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating event:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear el evento',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/events']);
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
