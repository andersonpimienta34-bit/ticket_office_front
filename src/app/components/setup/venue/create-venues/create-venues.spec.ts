import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVenues } from './create-venues';

describe('CreateVenues', () => {
  let component: CreateVenues;
  let fixture: ComponentFixture<CreateVenues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVenues]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVenues);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
