import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class ContactoComponent {
  contactoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(100)]],
      correo: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      telefono: ['', [Validators.maxLength(20)]],
      mensaje: ['', [Validators.required]],
      fecha_envio: [new Date().toISOString().split('T')[0]]
    });
  }

  enviarMensaje(): void {
    if (this.contactoForm.valid) {
      console.log('Datos del formulario:', this.contactoForm.value);
      alert('Mensaje enviado correctamente. ¡Gracias por contactarnos!');
      this.contactoForm.reset({
        fecha_envio: new Date().toISOString().split('T')[0]
      });
    } else {
      alert('Por favor completa todos los campos obligatorios.');
    }
  }
}

