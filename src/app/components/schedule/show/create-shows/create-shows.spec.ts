import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateShows } from './create-shows';

describe('CreateShows', () => {
  let component: CreateShows;
  let fixture: ComponentFixture<CreateShows>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateShows]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateShows);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
