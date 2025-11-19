import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';

import { CheckinService } from '../../../../services/access/checkin';
import { TicketService } from '../../../../services/access/ticket';
import { CheckinI } from '../../../../models/access/checkin';
import { TicketResponseI } from '../../../../models/access/ticket';

@Component({
  selector: 'app-create-checkins',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    Select,
  ],
  templateUrl: './create-checkins.html',
  providers: [MessageService],
})
export class CreateCheckins implements OnInit {
  form: FormGroup;
  loading = false;

  tickets: TicketResponseI[] = [];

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
    private checkinService: CheckinService,
    private ticketService: TicketService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      ticket_id: [null, Validators.required],
      gate: [''],
      checkin_status: ['pending', Validators.required],
      status: ['active', Validators.required],
    });
  }

  ngOnInit(): void {
    this.ticketService.getAll().subscribe({
      next: (tickets) => {
        this.tickets = tickets.filter(
          (t) => t.status === 'active'
        );
      },
      error: (err) => console.error(err),
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Completa todos los campos obligatorios.',
      });
      return;
    }

    this.loading = true;

    const payload: CheckinI = {
      ...this.form.value,
      checkin_datetime: new Date().toISOString(),
    };

    this.checkinService.create(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Checkin creado exitosamente',
        });
        setTimeout(() => this.router.navigate(['/checkins']), 800);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear el checkin',
        });
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/checkins']);
  }
}
