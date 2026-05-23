import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutenticacionService } from '../../core/services/Autenticacion.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrl: './register.css',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    FormsModule,
  ]
})
export class Register {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1️⃣ VARIABLES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  name: string = '';
  email: string = '';
  emailConfirmacion: string = '';
  password: string = '';
  passwordConfirmacion: string = '';
  error: string = '';
  cargando: boolean = false;

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 2️⃣ SERVICIOS INYECTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  constructor(
    private authService: AutenticacionService,
    private router: Router
  ) { }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 3️⃣ VALIDACIONES LOCALES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  validar(): boolean {
    if (!this.name || !this.email || !this.password) {
      this.error = 'Todos los campos son obligatorios';
      return false;
    }
    if (this.email !== this.emailConfirmacion) {
      this.error = 'Los emails no coinciden';
      return false;
    }
    if (this.password !== this.passwordConfirmacion) {
      this.error = 'Las contraseñas no coinciden';
      return false;
    }
    if (this.password.length < 8) {
      this.error = 'La contraseña debe tener al menos 8 caracteres';
      return false;
    }
    return true;
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 4️⃣ REGISTER
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  register(): void {
    this.error = '';

    if (!this.validar()) return;

    this.cargando = true;

    this.authService.register({
      name: this.name,
      email: this.email,
      password: this.password,
      password_confirmation: this.passwordConfirmacion
    }).subscribe({
      next: () => {
        this.router.navigate(['/inicio']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al crear la cuenta';
        this.cargando = false;
      }
    });
  }
}