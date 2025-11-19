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
import { SeatService } from '../../../../services/schedule/seat';
import { SeatResponseI } from '../../../../models/schedule/seat';

@Component({
  selector: 'app-show-seats',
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
  templateUrl: './show-seats.html',
})
export class ShowSeats implements OnInit, OnDestroy {
  seats: SeatResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private seatService: SeatService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadSeats();

    this.subscription.add(
      this.seatService.seats$.subscribe((data) => {
        this.seats = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadSeats(): void {
    this.loading = true;
    this.subscription.add(
      this.seatService.getAllSeats().subscribe({
        next: (seats) => {
          this.seats = seats;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading seats:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los asientos',
          });
          this.loading = false;
        },
      })
    );
  }

  getSeatStatusLabel(status: string): string {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'reserved':
        return 'Reservado';
      case 'sold':
        return 'Vendido';
      case 'blocked':
        return 'Bloqueado';
      default:
        return status;
    }
  }

  getSeatStatusClasses(status: string): string {
    switch (status) {
      case 'available':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'reserved':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'sold':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'blocked':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  }

  getStatusLabel(status: string): string {
    return status === 'active' ? 'Activo' : 'Inactivo';
  }

  getStatusClasses(status: string): string {
    return status === 'active'
      ? 'bg-teal-50 text-teal-700 border-teal-200'
      : 'bg-zinc-100 text-zinc-700 border-zinc-300';
  }

  confirmDelete(seat: SeatResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el asiento "${seat.row}-${seat.number}" de la función "${seat.show?.event?.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (seat.id) this.deleteSeat(seat.id);
      },
    });
  }

  deleteSeat(id: number): void {
    this.subscription.add(
      this.seatService.deleteSeat(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Asiento eliminado correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting seat:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el asiento',
          });
        },
      })
    );
  }
}
