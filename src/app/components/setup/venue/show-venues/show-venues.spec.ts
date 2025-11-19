import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowVenues } from './show-venues';

describe('ShowVenues', () => {
  let component: ShowVenues;
  let fixture: ComponentFixture<ShowVenues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowVenues]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowVenues);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
