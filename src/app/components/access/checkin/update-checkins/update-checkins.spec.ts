import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateCheckins } from './update-checkins';

describe('UpdateCheckins', () => {
  let component: UpdateCheckins;
  let fixture: ComponentFixture<UpdateCheckins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateCheckins]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateCheckins);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
