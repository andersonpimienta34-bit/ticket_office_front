import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowTickets } from './show-tickets';

describe('ShowTickets', () => {
  let component: ShowTickets;
  let fixture: ComponentFixture<ShowTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowTickets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowTickets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
