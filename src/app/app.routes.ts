import { Routes } from '@angular/router';
import { CreateCheckins } from './components/access/checkin/create-checkins/create-checkins';
import { ShowCheckins } from './components/access/checkin/show-checkins/show-checkins';
import { UpdateCheckins } from './components/access/checkin/update-checkins/update-checkins';
import { CreatePromotions } from './components/access/promotion/create-promotions/create-promotions';
import { ShowPromotions } from './components/access/promotion/show-promotions/show-promotions';
import { UpdatePromotions } from './components/access/promotion/update-promotions/update-promotions';
import { CreateTicketPromotions } from './components/access/ticket-promotion/create-ticket-promotions/create-ticket-promotions';
import { ShowTicketPromotions } from './components/access/ticket-promotion/show-ticket-promotions/show-ticket-promotions';
import { UpdateTicketPromotions } from './components/access/ticket-promotion/update-ticket-promotions/update-ticket-promotions';
import { CreateTickets } from './components/access/ticket/create-tickets/create-tickets';
import { ShowTickets } from './components/access/ticket/show-tickets/show-tickets';
import { UpdateTickets } from './components/access/ticket/update-tickets/update-tickets';
import { CreateCustomers } from './components/accounts/customer/create-customers/create-customers';
import { ShowCustomers } from './components/accounts/customer/show-customers/show-customers';
import { UpdateCustomers } from './components/accounts/customer/update-customers/update-customers';
import { CreatePayments } from './components/accounts/payment/create-payments/create-payments';
import { ShowPayments } from './components/accounts/payment/show-payments/show-payments';
import { UpdatePayments } from './components/accounts/payment/update-payments/update-payments';
import { CreateSeats } from './components/schedule/seat/create-seats/create-seats';
import { ShowSeats } from './components/schedule/seat/show-seats/show-seats';
import { UpdateSeats } from './components/schedule/seat/update-seats/update-seats';
import { CreateShows } from './components/schedule/show/create-shows/create-shows';
import { ShowShows } from './components/schedule/show/show-shows/show-shows';
import { UpdateShows } from './components/schedule/show/update-shows/update-shows';
import { CreateCategories } from './components/setup/category/create-categories/create-categories';
import { ShowCategories } from './components/setup/category/show-categories/show-categories';
import { UpdateCategories } from './components/setup/category/update-categories/update-categories';
import { CreateEvents } from './components/setup/event/create-events/create-events';
import { ShowEvents } from './components/setup/event/show-events/show-events';
import { UpdateEvents } from './components/setup/event/update-events/update-events';
import { CreateVenues } from './components/setup/venue/create-venues/create-venues';
import { ShowVenues } from './components/setup/venue/show-venues/show-venues';
import { UpdateVenues } from './components/setup/venue/update-venues/update-venues';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/',
    pathMatch: 'full',
  },
  // ─── SETUP ────────────────────────────────────────────────────────────
  { path: 'categories', component: ShowCategories },
  { path: 'categories/create', component: CreateCategories },
  { path: 'categories/update/:id', component: UpdateCategories },

  { path: 'venues', component: ShowVenues },
  { path: 'venues/create', component: CreateVenues },
  { path: 'venues/update/:id', component: UpdateVenues },

  { path: 'events', component: ShowEvents },
  { path: 'events/create', component: CreateEvents },
  { path: 'events/update/:id', component: UpdateEvents },

  // ─── SCHEDULE ─────────────────────────────────────────────────────────
  { path: 'shows', component: ShowShows },
  { path: 'shows/create', component: CreateShows },
  { path: 'shows/update/:id', component: UpdateShows },

  { path: 'seats', component: ShowSeats },
  { path: 'seats/create', component: CreateSeats },
  { path: 'seats/update/:id', component: UpdateSeats },

  // ─── ACCOUNTS ─────────────────────────────────────────────────────────
  { path: 'customers', component: ShowCustomers },
  { path: 'customers/create', component: CreateCustomers },
  { path: 'customers/update/:id', component: UpdateCustomers },

  { path: 'payments', component: ShowPayments },
  { path: 'payments/create', component: CreatePayments },
  { path: 'payments/update/:id', component: UpdatePayments },

  // ─── ACCESS ───────────────────────────────────────────────────────────
  { path: 'promotions', component: ShowPromotions },
  { path: 'promotions/create', component: CreatePromotions },
  { path: 'promotions/update/:id', component: UpdatePromotions },

  { path: 'tickets', component: ShowTickets },
  { path: 'tickets/create', component: CreateTickets },
  { path: 'tickets/update/:id', component: UpdateTickets },

  { path: 'ticket-promotions', component: ShowTicketPromotions },
  { path: 'ticket-promotions/create', component: CreateTicketPromotions },
  { path: 'ticket-promotions/update/:id', component: UpdateTicketPromotions },

  { path: 'checkins', component: ShowCheckins },
  { path: 'checkins/create', component: CreateCheckins },
  { path: 'checkins/update/:id', component: UpdateCheckins },
];
