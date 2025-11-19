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
import { VenueService } from '../../../../services/setup/venue';
import { VenueResponseI } from '../../../../models/setup/venue';

@Component({
  selector: 'app-show-venues',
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
  templateUrl: './show-venues.html',
})
export class ShowVenues implements OnInit, OnDestroy {
  venues: VenueResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private venueService: VenueService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadVenues();

    this.subscription.add(
      this.venueService.venues$.subscribe((data) => {
        this.venues = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadVenues(): void {
    this.loading = true;
    this.subscription.add(
      this.venueService.getAllVenues().subscribe({
        next: (venues) => {
          this.venues = venues;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading venues:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los lugares',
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
      ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
      : 'bg-zinc-100 text-zinc-700 border-zinc-300';
  }

  confirmDelete(venue: VenueResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el lugar "${venue.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (venue.id) this.deleteVenue(venue.id);
      },
    });
  }

  deleteVenue(id: number): void {
    this.subscription.add(
      this.venueService.deleteVenue(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Lugar eliminado correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting venue:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el lugar',
          });
        },
      })
    );
  }
}
