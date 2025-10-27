import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckoutDireccion } from './checkout-direccion';

describe('CheckoutDireccion', () => {
  let component: CheckoutDireccion;
  let fixture: ComponentFixture<CheckoutDireccion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutDireccion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckoutDireccion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
