import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowEvents } from './show-events';

describe('ShowEvents', () => {
  let component: ShowEvents;
  let fixture: ComponentFixture<ShowEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
