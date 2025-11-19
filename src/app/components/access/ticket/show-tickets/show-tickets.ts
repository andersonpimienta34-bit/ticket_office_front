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
import { TicketService } from '../../../../services/access/ticket';
import { TicketResponseI } from '../../../../models/access/ticket';

@Component({
  selector: 'app-show-tickets',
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
  templateUrl: './show-tickets.html',
})
export class ShowTickets implements OnInit, OnDestroy {
  tickets: TicketResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private ticketService: TicketService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadTickets();

    this.subscription.add(
      this.ticketService.data$.subscribe((data) => {
        this.tickets = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadTickets(): void {
    this.loading = true;
    this.subscription.add(
      this.ticketService.getAll().subscribe({
        next: (tickets) => {
          this.tickets = tickets;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading tickets:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los tickets',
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

  getTicketStatusLabel(status: string): string {
    switch (status) {
      case 'reserved':
        return 'Reservado';
      case 'paid':
        return 'Pagado';
      case 'cancelled':
        return 'Cancelado';
      case 'used':
        return 'Usado';
      default:
        return status;
    }
  }

  getTicketStatusClasses(status: string): string {
    switch (status) {
      case 'reserved':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'paid':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'used':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  }

  confirmDelete(ticket: TicketResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el ticket "${ticket.ticket_code}" del cliente "${ticket.customer.first_name} ${ticket.customer.last_name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (ticket.id) this.deleteTicket(ticket.id);
      },
    });
  }

  deleteTicket(id: number): void {
    this.subscription.add(
      this.ticketService.delete(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Ticket eliminado correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting ticket:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el ticket',
          });
        },
      })
    );
  }
}
