import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowShows } from './show-shows';

describe('ShowShows', () => {
  let component: ShowShows;
  let fixture: ComponentFixture<ShowShows>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowShows]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowShows);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
