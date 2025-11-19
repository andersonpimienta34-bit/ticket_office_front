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
import { CategoryService } from '../../../../services/setup/category';
import { CategoryResponseI } from '../../../../models/setup/category';

@Component({
  selector: 'app-show-categories',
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
  templateUrl: './show-categories.html',
})
export class ShowCategories implements OnInit, OnDestroy {
  categories: CategoryResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private categoryService: CategoryService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadCategories();

    this.subscription.add(
      this.categoryService.categories$.subscribe((data) => {
        this.categories = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadCategories(): void {
    this.loading = true;
    this.subscription.add(
      this.categoryService.getAllCategories().subscribe({
        next: (categories) => {
          this.categories = categories;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading categories:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las categorías',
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
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : 'bg-zinc-100 text-zinc-700 border-zinc-300';
  }

  confirmDelete(category: CategoryResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar la categoría "${category.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (category.id) this.deleteCategory(category.id);
      },
    });
  }

  deleteCategory(id: number): void {
    this.subscription.add(
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Categoría eliminado correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting category:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la categoría',
          });
        },
      })
    );
  }
}
