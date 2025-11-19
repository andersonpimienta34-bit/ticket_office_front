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

import { TicketPromotionService } from '../../../../services/access/ticket-promotion';
import {
  TicketPromotionI,
  TicketPromotionResponseI,
} from '../../../../models/access/ticket-promotion';
import { TicketService } from '../../../../services/access/ticket';
import { PromotionService } from '../../../../services/access/promotion';
import { TicketResponseI } from '../../../../models/access/ticket';
import { PromotionResponseI } from '../../../../models/access/promotion';

@Component({
  selector: 'app-update-ticket-promotions',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-ticket-promotions.html',
  providers: [MessageService],
})
export class UpdateTicketPromotions implements OnInit {
  form: FormGroup;
  loading = false;
  itemId = 0;

  tickets: TicketResponseI[] = [];
  promotions: PromotionResponseI[] = [];
  currentItem: TicketPromotionResponseI | null = null;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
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
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.itemId = parseInt(idParam, 10);
      this.loadBaseData();
    }
  }

  loadBaseData(): void {
    this.loading = true;

    this.ticketService.getAll().subscribe({
      next: (tickets) => {
        this.tickets = tickets.filter((t) => t.status === 'active');
      },
      error: (err) => console.error('Error loading tickets:', err),
    });

    this.promotionService.getActive().subscribe({
      next: (promos) => (this.promotions = promos),
      error: (err) => console.error('Error loading promotions:', err),
    });

    this.ticketPromotionService.getById(this.itemId).subscribe({
      next: (item) => {
        this.currentItem = item;
        this.form.patchValue({
          ticket_id: item.ticket.id,
          promotion_id: item.promotion.id,
          applied_amount: item.applied_amount,
          status: item.status,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading ticket promotion:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el descuento',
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
    const payload: Partial<TicketPromotionI> = this.form.value;

    this.ticketPromotionService.update(this.itemId, payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Descuento actualizado correctamente',
        });
        setTimeout(() => {
          this.router.navigate(['/ticket-promotions']);
        }, 800);
      },
      error: (error) => {
        console.error('Error updating ticket promotion:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el descuento',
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
