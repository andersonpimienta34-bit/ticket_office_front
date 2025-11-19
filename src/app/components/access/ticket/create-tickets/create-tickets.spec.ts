import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTickets } from './create-tickets';

describe('CreateTickets', () => {
  let component: CreateTickets;
  let fixture: ComponentFixture<CreateTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTickets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateTickets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
