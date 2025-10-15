import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
usuarioform= new FormGroup({
  nombre: new FormControl('', Validators.required),
  apellido: new FormControl('', Validators.required),
  correo: new FormControl('', [Validators.required, Validators.email]),
  teléfono: new FormControl('', Validators.required)
});

enviar () {
  if(this.usuarioform.valid){
    console.log('Datos enviados:', this.usuarioform.value);
    alert('Campos verificados correctamente');
  
  }else{
    alert('Porfavor, ingrese los datos correctamente');
  }
}
}
