import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSeats } from './update-seats';

describe('UpdateSeats', () => {
  let component: UpdateSeats;
  let fixture: ComponentFixture<UpdateSeats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateSeats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateSeats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
