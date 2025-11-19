import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowSeats } from './show-seats';

describe('ShowSeats', () => {
  let component: ShowSeats;
  let fixture: ComponentFixture<ShowSeats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowSeats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowSeats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
