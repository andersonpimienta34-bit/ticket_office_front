import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTicketPromotions } from './update-ticket-promotions';

describe('UpdateTicketPromotions', () => {
  let component: UpdateTicketPromotions;
  let fixture: ComponentFixture<UpdateTicketPromotions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateTicketPromotions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateTicketPromotions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
