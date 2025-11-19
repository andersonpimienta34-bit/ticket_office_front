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

import { CustomerService } from '../../../../services/accounts/customer';
import { CustomerI } from '../../../../models/accounts/customer';

@Component({
  selector: 'app-create-customers',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-customers.html',
  providers: [MessageService],
})
export class CreateCustomers {
  form: FormGroup;
  loading = false;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private customerService: CustomerService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      document_id: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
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
    const payload: CustomerI = this.form.value;

    this.customerService.createCustomer(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Cliente creado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/customers']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating customer:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear el cliente',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/customers']);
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
      if (field.errors['email']) return 'Email no válido';
    }
    return '';
  }
}
