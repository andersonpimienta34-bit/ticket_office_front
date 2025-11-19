import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowTicketPromotions } from './show-ticket-promotions';

describe('ShowTicketPromotions', () => {
  let component: ShowTicketPromotions;
  let fixture: ComponentFixture<ShowTicketPromotions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowTicketPromotions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowTicketPromotions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
