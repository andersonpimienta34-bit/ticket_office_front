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
import { PromotionService } from '../../../../services/access/promotion';
import { PromotionResponseI } from '../../../../models/access/promotion';

@Component({
  selector: 'app-show-promotions',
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
  templateUrl: './show-promotions.html',
})
export class ShowPromotions implements OnInit, OnDestroy {
  promotions: PromotionResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private promotionService: PromotionService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPromotions();

    this.subscription.add(
      this.promotionService.data$.subscribe((data) => {
        this.promotions = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadPromotions(): void {
    this.loading = true;
    this.subscription.add(
      this.promotionService.getAll().subscribe({
        next: (promos) => {
          this.promotions = promos;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading promotions:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las promociones',
          });
          this.loading = false;
        },
      })
    );
  }

  getStatusLabel(status: string): string {
    return status === 'active' ? 'Activa' : 'Inactiva';
  }

  getStatusClasses(status: string): string {
    return status === 'active'
      ? 'bg-violet-50 text-violet-700 border-violet-200'
      : 'bg-zinc-100 text-zinc-700 border-zinc-300';
  }

  confirmDelete(promotion: PromotionResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar la promoción "${promotion.name}" (${promotion.code})?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (promotion.id) this.deletePromotion(promotion.id);
      },
    });
  }

  deletePromotion(id: number): void {
    this.subscription.add(
      this.promotionService.delete(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Promoción eliminada correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting promotion:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la promoción',
          });
        },
      })
    );
  }
}
