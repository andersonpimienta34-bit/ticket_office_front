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

import { PromotionService } from '../../../../services/access/promotion';
import { PromotionI } from '../../../../models/access/promotion';

@Component({
  selector: 'app-update-promotions',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-promotions.html',
  providers: [MessageService],
})
export class UpdatePromotions implements OnInit {
  form: FormGroup;
  loading = false;
  promotionId = 0;

  statusOptions = [
    { label: 'Activa', value: 'active' },
    { label: 'Inactiva', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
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

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.promotionId = parseInt(idParam, 10);
      this.loadPromotion();
    }
  }

  loadPromotion(): void {
    this.loading = true;
    this.promotionService.getById(this.promotionId).subscribe({
      next: (promo) => {
        this.form.patchValue({
          name: promo.name,
          code: promo.code,
          description: promo.description,
          discount_percentage: promo.discount_percentage,
          start_date: promo.start_date,
          end_date: promo.end_date,
          status: promo.status,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading promotion:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la promoción',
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
        detail: 'Por favor complete los campos requeridos correctamente',
      });
      return;
    }

    this.loading = true;
    const payload: Partial<PromotionI> = this.form.value;

    this.promotionService.update(this.promotionId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Promoción actualizada correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/promotions']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating promotion:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar la promoción',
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
