import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListVehicle } from './list-vehicle';

describe('ListVehicle', () => {
  let component: ListVehicle;
  let fixture: ComponentFixture<ListVehicle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListVehicle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListVehicle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
