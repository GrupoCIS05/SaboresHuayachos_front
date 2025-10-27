import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecuperarModal } from './recuperar-modal';

describe('RecuperarModal', () => {
  let component: RecuperarModal;
  let fixture: ComponentFixture<RecuperarModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecuperarModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecuperarModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
