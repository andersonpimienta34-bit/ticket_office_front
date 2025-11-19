import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPromotions } from './show-promotions';

describe('ShowPromotions', () => {
  let component: ShowPromotions;
  let fixture: ComponentFixture<ShowPromotions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPromotions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPromotions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
