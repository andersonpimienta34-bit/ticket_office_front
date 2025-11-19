import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';

import { CheckinService } from '../../../../services/access/checkin';
import { TicketService } from '../../../../services/access/ticket';

@Component({
  selector: 'app-update-checkins',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './update-checkins.html',
  providers: [MessageService],
})
export class UpdateCheckins implements OnInit {
  form!: FormGroup;
  loading = false;
  id = 0;

  tickets: any[] = [];

  checkinStatusOptions = [
    { label: 'Pendiente', value: 'pending' },
    { label: 'Check-in realizado', value: 'checked_in' },
    { label: 'Rechazado', value: 'rejected' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private checkinService: CheckinService,
    private ticketService: TicketService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      ticket_id: [null, Validators.required],
      gate: [''],
      checkin_status: ['pending', Validators.required],
      status: ['active', Validators.required],
    });

    this.loadTickets();
    this.loadItem();
  }

  loadTickets(): void {
    this.ticketService.getAll().subscribe((tickets) => {
      this.tickets = tickets.filter((t) => t.status === 'active');
    });
  }

  loadItem(): void {
    this.loading = true;
    this.checkinService.getById(this.id).subscribe({
      next: (item) => {
        this.form.patchValue({
          ticket_id: item.ticket.id,
          gate: item.gate,
          checkin_status: item.checkin_status,
          status: item.status,
        });
        this.loading = false;
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el checkin',
        });
        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Complete los campos correctamente',
      });
      return;
    }

    this.loading = true;

    this.checkinService.update(this.id, this.form.value).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Checkin actualizado correctamente',
        });
        setTimeout(() => this.router.navigate(['/checkins']), 800);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/checkins']);
  }
}
