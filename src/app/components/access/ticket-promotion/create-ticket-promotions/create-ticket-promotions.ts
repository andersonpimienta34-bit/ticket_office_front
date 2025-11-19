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
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';

import { TicketPromotionService } from '../../../../services/access/ticket-promotion';
import { TicketPromotionI } from '../../../../models/access/ticket-promotion';
import { TicketService } from '../../../../services/access/ticket';
import { PromotionService } from '../../../../services/access/promotion';
import { TicketResponseI } from '../../../../models/access/ticket';
import { PromotionResponseI } from '../../../../models/access/promotion';

@Component({
  selector: 'app-create-ticket-promotions',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-ticket-promotions.html',
  providers: [MessageService],
})
export class CreateTicketPromotions implements OnInit {
  form: FormGroup;
  loading = false;

  tickets: TicketResponseI[] = [];
  promotions: PromotionResponseI[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private ticketPromotionService: TicketPromotionService,
    private ticketService: TicketService,
    private promotionService: PromotionService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      ticket_id: [null, Validators.required],
      promotion_id: [null, Validators.required],
      applied_amount: [0, [Validators.required, Validators.min(0.01)]],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadTickets();
    this.loadPromotions();
  }

  loadTickets(): void {
    this.ticketService.getAll().subscribe({
      next: (tickets) => {
        // Solo tickets activos
        this.tickets = tickets.filter((t) => t.status === 'active');
      },
      error: (err) => console.error('Error loading tickets:', err),
    });
  }

  loadPromotions(): void {
    this.promotionService.getActive().subscribe({
      next: (promos) => (this.promotions = promos),
      error: (err) => console.error('Error loading promotions:', err),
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
    const payload: TicketPromotionI = this.form.value;

    this.ticketPromotionService.create(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Descuento aplicado correctamente al ticket',
        });
        setTimeout(() => {
          this.router.navigate(['/ticket-promotions']);
        }, 800);
      },
      error: (error) => {
        console.error('Error creating ticket promotion:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al aplicar el descuento',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/ticket-promotions']);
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
      if (field.errors['min']) return 'Debe ser mayor que 0';
    }
    return '';
  }
}
