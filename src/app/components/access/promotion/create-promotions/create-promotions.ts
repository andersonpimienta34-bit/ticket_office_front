import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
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

import { PromotionService } from '../../../../services/access/promotion';
import { PromotionI } from '../../../../models/access/promotion';

@Component({
  selector: 'app-create-promotions',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-promotions.html',
  providers: [MessageService],
})
export class CreatePromotions {
  form: FormGroup;
  loading = false;

  statusOptions = [
    { label: 'Activa', value: 'active' },
    { label: 'Inactiva', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private promotionService: PromotionService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      code: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      discount_percentage: [0, [Validators.required, Validators.min(0.01)]],
      start_date: [null, Validators.required],
      end_date: [null],
      status: ['active', Validators.required],
    });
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

    this.loading = true;
    const payload: PromotionI = this.form.value;

    this.promotionService.create(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Promoción creada correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/promotions']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating promotion:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear la promoción',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/promotions']);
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
        return 'El descuento debe ser mayor que 0';
      }
    }
    return '';
  }
}
