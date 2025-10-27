import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckoutRevision } from './checkout-revision';

describe('CheckoutRevision', () => {
  let component: CheckoutRevision;
  let fixture: ComponentFixture<CheckoutRevision>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutRevision]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckoutRevision);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
