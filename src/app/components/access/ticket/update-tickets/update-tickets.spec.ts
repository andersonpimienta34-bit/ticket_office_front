import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTickets } from './update-tickets';

describe('UpdateTickets', () => {
  let component: UpdateTickets;
  let fixture: ComponentFixture<UpdateTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateTickets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateTickets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
