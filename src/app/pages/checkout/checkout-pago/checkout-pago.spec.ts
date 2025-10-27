import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckoutPago } from './checkout-pago';

describe('CheckoutPago', () => {
  let component: CheckoutPago;
  let fixture: ComponentFixture<CheckoutPago>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutPago]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckoutPago);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
