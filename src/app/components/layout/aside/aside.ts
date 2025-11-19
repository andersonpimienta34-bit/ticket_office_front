import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu, RouterModule],
  templateUrl: './aside.html',
})
export class Aside {
  year = new Date().getFullYear();
  items: MenuItem[] = [];

  ngOnInit(): void {
    this.items = [
      // DASHBOARD / GENERAL
      {
        label: 'Panel R-Ticket',
        icon: 'pi pi-home',
        items: [
          {
            label: 'Cartelera',
            icon: 'pi pi-megaphone',
            items: [
              {
                label: 'Eventos',
                icon: 'pi pi-calendar',
                items: [
                  { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/events'] },
                  { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/events/create'] },
                ],
              },
              {
                label: 'Funciones',
                icon: 'pi pi-clock',
                items: [
                  { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/shows'] },
                  { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/shows/create'] },
                ],
              },
              {
                label: 'Sillas',
                icon: 'pi pi-th-large',
                items: [
                  { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/seats'] },
                  { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/seats/create'] },
                ],
              },
            ],
          },
        ],
      },

      // CONFIGURACIÓN BASE (SETUP)
      {
        label: 'Configuración',
        icon: 'pi pi-cog',
        items: [
          {
            label: 'Categorías',
            icon: 'pi pi-tags',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/categories'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/categories/create'] },
            ],
          },
          {
            label: 'Lugares',
            icon: 'pi pi-building',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/venues'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/venues/create'] },
            ],
          },
        ],
      },

      // CLIENTES Y PAGOS (ACCOUNTS)
      {
        label: 'Clientes y pagos',
        icon: 'pi pi-users',
        items: [
          {
            label: 'Clientes',
            icon: 'pi pi-id-card',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/customers'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/customers/create'] },
            ],
          },
          {
            label: 'Pagos',
            icon: 'pi pi-credit-card',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/payments'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/payments/create'] },
            ],
          },
        ],
      },

      // ACCESO Y TICKETS (ACCESS)
      {
        label: 'Acceso y tickets',
        icon: 'pi pi-ticket',
        items: [
          {
            label: 'Promociones',
            icon: 'pi pi-percentage',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/promotions'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/promotions/create'] },
            ],
          },
          {
            label: 'Tickets',
            icon: 'pi pi-ticket',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/tickets'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/tickets/create'] },
            ],
          },
          {
            label: 'Descuentos en ticket',
            icon: 'pi pi-percentage',
            items: [
              {
                label: 'Mostrar',
                icon: 'pi pi-list',
                routerLink: ['/ticket-promotions'],
              },
              {
                label: 'Crear',
                icon: 'pi pi-plus',
                routerLink: ['/ticket-promotions/create'],
              },
            ],
          },
          {
            label: 'Check-in',
            icon: 'pi pi-sign-in',
            items: [
              { label: 'Mostrar', icon: 'pi pi-list', routerLink: ['/checkins'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/checkins/create'] },
            ],
          },
        ],
      },
    ];
  }
}
