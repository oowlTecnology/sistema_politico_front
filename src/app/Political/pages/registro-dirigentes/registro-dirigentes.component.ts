import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

interface Opcion {
  value: string;
  label: string;
}

@Component({
  selector: 'app-registro-dirigentes',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registro-dirigentes.component.html',
  styleUrls: ['./registro-dirigentes.component.scss']
})
export class RegistroDirigentesComponent {
  registroForm: FormGroup;
  consultando = false;
  provincias: Opcion[] = [
    { value: 'santo-domingo', label: 'Santo Domingo' },
    { value: 'santiago', label: 'Santiago' },
    { value: 'la-vega', label: 'La Vega' },
    { value: 'azua', label: 'Azua' }
    // ...agrega más provincias
  ];
  municipios: Opcion[] = [
    { value: 'sd-este', label: 'Santo Domingo Este' },
    { value: 'sd-oeste', label: 'Santo Domingo Oeste' },
    { value: 'santiago', label: 'Santiago' },
    { value: 'la-vega', label: 'La Vega' }
    // ...agrega más municipios
  ];
  recintos: Opcion[] = [
    { value: 'recinto-1', label: 'Recinto 1' },
    { value: 'recinto-2', label: 'Recinto 2' },
    { value: 'recinto-3', label: 'Recinto 3' }
    // ...agrega más recintos
  ];
  colegios: Opcion[] = [
    { value: 'colegio-1', label: 'Colegio 1' },
    { value: 'colegio-2', label: 'Colegio 2' },
    { value: 'colegio-3', label: 'Colegio 3' }
    // ...agrega más colegios
  ];

  private fb = inject(FormBuilder);

  constructor() {
    this.registroForm = this.fb.group({
      cedula: ['', [Validators.required, Validators.pattern(/^\d{3}-?\d{7}-?\d{1}$/)]],
      nombreCompleto: ['', Validators.required],
      direccion: ['', Validators.required],
      otraDireccion: [''],
      telefonoCasa: ['', [Validators.pattern(/^\d{3}-?\d{3}-?\d{4}$/)]],
      telefonoCelular: ['', [Validators.required, Validators.pattern(/^\d{3}-?\d{3}-?\d{4}$/)]],
      provincia: ['', Validators.required],
      municipio: ['', Validators.required],
      recinto: ['', Validators.required],
      colegio: ['', Validators.required],
      comentario: ['']
    });
  }

  consultarCedula() {
    if (this.registroForm.get('cedula')?.invalid) return;
    this.consultando = true;
    setTimeout(() => {
      // Simulación de consulta y autollenado
      this.registroForm.patchValue({
        nombreCompleto: 'Juan Pérez',
        direccion: 'Av. Independencia #123',
        otraDireccion: 'Apto. 4B',
        telefonoCasa: '809-555-1234',
        telefonoCelular: '829-555-5678',
        provincia: 'santo-domingo',
        municipio: 'sd-este',
        recinto: 'recinto-1',
        colegio: 'colegio-1',
        comentario: 'Dirigente activo en la zona.'
      });
      this.consultando = false;
    }, 1200);
  }

  registrar() {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }
    // Aquí iría la lógica de registro (API, etc.)
    alert('¡Dirigente registrado exitosamente!');
    this.registroForm.reset();
  }

  get f() { return this.registroForm.controls; }
}
