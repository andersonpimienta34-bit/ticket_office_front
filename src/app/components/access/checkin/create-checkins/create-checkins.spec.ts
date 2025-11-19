import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCheckins } from './create-checkins';

describe('CreateCheckins', () => {
  let component: CreateCheckins;
  let fixture: ComponentFixture<CreateCheckins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCheckins]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCheckins);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
