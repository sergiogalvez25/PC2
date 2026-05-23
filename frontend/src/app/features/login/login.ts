import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutenticacionService } from '../../core/services/Autenticacion.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    FormsModule,
  ]
})
export class Login {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1️⃣ VARIABLES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  email: string = '';
  password: string = '';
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
    if (!this.email || !this.password) {
      this.error = 'Todos los campos son obligatorios';
      return false;
    }
    if (!this.email.includes('@')) {
      this.error = 'El email no es válido';
      return false;
    }
    return true;
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 4️⃣ LOGIN
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  login(): void {
    this.error = '';

    if (!this.validar()) return;

    this.cargando = true;

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/inicio']);
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Credenciales incorrectas';
        this.cargando = false;
      }
    });
  }
}