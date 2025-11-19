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
import { ShowService } from '../../../../services/schedule/show';
import { ShowResponseI } from '../../../../models/schedule/show';

@Component({
  selector: 'app-show-shows',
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
  templateUrl: './show-shows.html',
})
export class ShowShows implements OnInit, OnDestroy {
  shows: ShowResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private showService: ShowService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadShows();

    this.subscription.add(
      this.showService.shows$.subscribe((data) => {
        this.shows = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadShows(): void {
    this.loading = true;
    this.subscription.add(
      this.showService.getAllShows().subscribe({
        next: (shows) => {
          this.shows = shows;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading shows:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las funciones',
          });
          this.loading = false;
        },
      })
    );
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'scheduled':
        return 'Programada';
      case 'ongoing':
        return 'En curso';
      case 'finished':
        return 'Finalizada';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  }

  getStatusClasses(status: string): string {
    switch (status) {
      case 'scheduled':
        return 'bg-violet-50 text-violet-700 border-violet-200';
      case 'ongoing':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'finished':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      case 'cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  }

  confirmDelete(show: ShowResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar la función de "${show.event?.name}" en "${show.venue?.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (show.id) this.deleteShow(show.id);
      },
    });
  }

  deleteShow(id: number): void {
    this.subscription.add(
      this.showService.deleteShow(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Función eliminada correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting show:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la función',
          });
        },
      })
    );
  }
}
