import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSeats } from './create-seats';

describe('CreateSeats', () => {
  let component: CreateSeats;
  let fixture: ComponentFixture<CreateSeats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSeats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateSeats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
