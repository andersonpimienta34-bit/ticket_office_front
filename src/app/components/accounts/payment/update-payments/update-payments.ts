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

import { PaymentService } from '../../../../services/accounts/payment';
import { CustomerService } from '../../../../services/accounts/customer';
import { PaymentI } from '../../../../models/accounts/payment';
import { CustomerResponseI } from '../../../../models/accounts/customer';

@Component({
  selector: 'app-update-payments',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-payments.html',
  providers: [MessageService],
})
export class UpdatePayments implements OnInit {
  form: FormGroup;
  loading = false;
  paymentId = 0;

  customerList: CustomerResponseI[] = [];

  methodOptions = [
    { label: 'Tarjeta', value: 'card' },
    { label: 'Efectivo', value: 'cash' },
    { label: 'Transferencia', value: 'transfer' },
    { label: 'Otro', value: 'other' },
  ];

  paymentStatusOptions = [
    { label: 'Pendiente', value: 'pending' },
    { label: 'Completado', value: 'completed' },
    { label: 'Fallido', value: 'failed' },
    { label: 'Reembolsado', value: 'refunded' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private customerService: CustomerService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      customer_id: [null, Validators.required],
      amount: [0, [Validators.required, Validators.min(0.01)]],
      method: ['card', Validators.required],
      reference_code: [''],
      payment_status: ['completed', Validators.required],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.paymentId = parseInt(idParam, 10);
      this.loadCustomers();
      this.loadPayment();
    }
  }

  loadCustomers(): void {
    this.customerService.getActiveCustomers().subscribe({
      next: (customers) => (this.customerList = customers),
      error: (err) => console.error('Error loading customers:', err),
    });
  }

  loadPayment(): void {
    this.loading = true;
    this.paymentService.getById(this.paymentId).subscribe({
      next: (payment) => {
        this.form.patchValue({
          customer_id: payment.customer?.id ?? null,
          amount: payment.amount,
          method: payment.method,
          reference_code: payment.reference_code,
          payment_status: payment.payment_status,
          status: payment.status,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading payment:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el pago',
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
    const payload: Partial<PaymentI> = this.form.value;

    this.paymentService.update(this.paymentId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Pago actualizado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/payments']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating payment:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el pago',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/payments']);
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
      if (field.errors['min']) return 'El monto debe ser mayor a 0';
    }
    return '';
  }
}
