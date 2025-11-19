import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowCheckins } from './show-checkins';

describe('ShowCheckins', () => {
  let component: ShowCheckins;
  let fixture: ComponentFixture<ShowCheckins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowCheckins]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowCheckins);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
