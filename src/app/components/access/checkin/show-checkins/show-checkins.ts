import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';

import { Subscription } from 'rxjs';
import { CheckinService } from '../../../../services/access/checkin';
import { CheckinResponseI } from '../../../../models/access/checkin';

@Component({
  selector: 'app-show-checkins',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './show-checkins.html',
})
export class ShowCheckins implements OnInit, OnDestroy {
  items: CheckinResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private checkinService: CheckinService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadItems();

    this.subscription.add(
      this.checkinService.data$.subscribe((x) => (this.items = x || []))
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadItems(): void {
    this.loading = true;
    this.subscription.add(
      this.checkinService.getAll().subscribe({
        next: (items) => {
          this.items = items;
          this.loading = false;
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los checkins',
          });
          this.loading = false;
        },
      })
    );
  }

  confirmDelete(item: CheckinResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar checkin del ticket "${item.ticket.ticket_code}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => item.id && this.deleteItem(item.id),
    });
  }

  deleteItem(id: number): void {
    this.subscription.add(
      this.checkinService.delete(id).subscribe({
        next: () =>
          this.messageService.add({
            severity: 'success',
            summary: 'Eliminado',
            detail: 'Checkin eliminado correctamente',
          }),
        error: () =>
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el checkin',
          }),
      })
    );
  }
}
