import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePromotions } from './update-promotions';

describe('UpdatePromotions', () => {
  let component: UpdatePromotions;
  let fixture: ComponentFixture<UpdatePromotions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdatePromotions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePromotions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
