import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';

import { Subscription } from 'rxjs';
import { TicketPromotionService } from '../../../../services/access/ticket-promotion';
import { TicketPromotionResponseI } from '../../../../models/access/ticket-promotion';

@Component({
  selector: 'app-show-ticket-promotions',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
    Tooltip,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './show-ticket-promotions.html',
})
export class ShowTicketPromotions implements OnInit, OnDestroy {
  items: TicketPromotionResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private ticketPromotionService: TicketPromotionService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadItems();

    this.subscription.add(
      this.ticketPromotionService.data$.subscribe((data) => {
        this.items = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadItems(): void {
    this.loading = true;
    this.subscription.add(
      this.ticketPromotionService.getAll().subscribe({
        next: (items) => {
          this.items = items;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading ticket promotions:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los descuentos de tickets',
          });
          this.loading = false;
        },
      })
    );
  }

  getStatusLabel(status: string): string {
    return status === 'active' ? 'Activo' : 'Inactivo';
  }

  getStatusClasses(status: string): string {
    return status === 'active'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : 'bg-zinc-100 text-zinc-700 border-zinc-300';
  }

  confirmDelete(item: TicketPromotionResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el descuento de la promoción "${item.promotion.code}" para el ticket "${item.ticket.ticket_code}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (item.id) this.deleteItem(item.id);
      },
    });
  }

  deleteItem(id: number): void {
    this.subscription.add(
      this.ticketPromotionService.delete(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Descuento eliminado correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting ticket promotion:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el descuento',
          });
        },
      })
    );
  }
}
