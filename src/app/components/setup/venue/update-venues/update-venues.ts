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

import { VenueService } from '../../../../services/setup/venue';
import { VenueI } from '../../../../models/setup/venue';

@Component({
  selector: 'app-update-venues',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-venues.html',
  providers: [MessageService],
})
export class UpdateVenues implements OnInit {
  form: FormGroup;
  loading = false;
  venueId = 0;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private venueService: VenueService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      address: ['', [Validators.required, Validators.minLength(3)]],
      city: [''],
      capacity: [0, [Validators.required, Validators.min(1)]],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.venueId = parseInt(idParam, 10);
      this.loadVenue();
    }
  }

  loadVenue(): void {
    this.loading = true;
    this.venueService.getVenueById(this.venueId).subscribe({
      next: (venue) => {
        this.form.patchValue({
          name: venue.name,
          address: venue.address,
          city: venue.city,
          capacity: venue.capacity,
          status: venue.status,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading venue:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el lugar',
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
    const payload: Partial<VenueI> = this.form.value;

    this.venueService.updateVenue(this.venueId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Lugar actualizado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/venues']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating venue:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el lugar',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/venues']);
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
      if (field.errors['min']) {
        return `Debe ser mayor que 0`;
      }
    }
    return '';
  }
}
