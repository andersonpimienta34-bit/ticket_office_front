import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateShows } from './update-shows';

describe('UpdateShows', () => {
  let component: UpdateShows;
  let fixture: ComponentFixture<UpdateShows>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateShows]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateShows);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
