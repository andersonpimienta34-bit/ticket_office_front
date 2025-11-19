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
import { CustomerService } from '../../../../services/accounts/customer';
import { CustomerResponseI } from '../../../../models/accounts/customer';

@Component({
  selector: 'app-show-customers',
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
  templateUrl: './show-customers.html',
})
export class ShowCustomers implements OnInit, OnDestroy {
  customers: CustomerResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private customerService: CustomerService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadCustomers();

    this.subscription.add(
      this.customerService.customers$.subscribe((data) => {
        this.customers = data || [];
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadCustomers(): void {
    this.loading = true;
    this.subscription.add(
      this.customerService.getAllCustomers().subscribe({
        next: (customers) => {
          this.customers = customers;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading customers:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los clientes',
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

  confirmDelete(customer: CustomerResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar al cliente "${customer.first_name} ${customer.last_name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        if (customer.id) this.deleteCustomer(customer.id);
      },
    });
  }

  deleteCustomer(id: number): void {
    this.subscription.add(
      this.customerService.deleteCustomer(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Cliente eliminado correctamente',
          });
        },
        error: (error) => {
          console.error('Error deleting customer:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el cliente',
          });
        },
      })
    );
  }
}
