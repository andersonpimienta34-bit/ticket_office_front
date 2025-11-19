import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateVenues } from './update-venues';

describe('UpdateVenues', () => {
  let component: UpdateVenues;
  let fixture: ComponentFixture<UpdateVenues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateVenues]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateVenues);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
