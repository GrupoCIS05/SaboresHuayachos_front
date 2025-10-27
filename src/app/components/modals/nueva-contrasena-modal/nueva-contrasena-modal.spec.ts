import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevaContrasenaModal } from './nueva-contrasena-modal';

describe('NuevaContrasenaModal', () => {
  let component: NuevaContrasenaModal;
  let fixture: ComponentFixture<NuevaContrasenaModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevaContrasenaModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuevaContrasenaModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
