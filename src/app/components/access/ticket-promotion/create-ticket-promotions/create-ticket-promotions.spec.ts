import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTicketPromotions } from './create-ticket-promotions';

describe('CreateTicketPromotions', () => {
  let component: CreateTicketPromotions;
  let fixture: ComponentFixture<CreateTicketPromotions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTicketPromotions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateTicketPromotions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
