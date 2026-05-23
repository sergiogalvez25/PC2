import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AutenticacionService } from '../../core/services/Autenticacion.service';
import { ReservaService } from '../../core/services/reserva.service';
import { User } from '../../core/models/user.model';
import { Reserva } from '../../core/models/reserva.model';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
  ]
})
export class Perfil implements OnInit {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1️⃣ VARIABLES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  usuario: User | null = null;
  reservas: Reserva[] = [];
  cargando: boolean = false;
  error: string = '';

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 2️⃣ SERVICIOS INYECTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  constructor(
    private authService: AutenticacionService,
    private reservaService: ReservaService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 3️⃣ SE EJECUTA AL CARGAR EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ngOnInit(): void {
    this.cargarUsuario();
    this.cargarReservas();
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 4️⃣ CARGAR USUARIO DEL LOCALSTORAGE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  cargarUsuario(): void {
    this.usuario = this.authService.getUser();
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 5️⃣ CARGAR RESERVAS DEL BACKEND
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  cargarReservas(): void {
    this.cargando = true;

    this.reservaService.getReservas().subscribe({
      next: (respuesta: any) => {
        this.reservas = respuesta.data;
        console.log('reservas', this.reservas);
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Error al cargar las reservas';
        this.cargando = false;
        console.error(err);
      }
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 6️⃣ CANCELAR RESERVA
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // En perfil.ts
  cancelarReserva(reserva: Reserva): void {
    this.reservaService.eliminarReserva(reserva).subscribe({
      next: () => {
        reserva.estado = 'cancelada';
      },
      error: (err) => {
        this.error = 'Error al cancelar la reserva';
        console.error(err);
      }
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 7️⃣ LOGOUT
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: () => {
        // Aunque falle en backend, limpiamos local
        this.router.navigate(['/login']);
      }
    });
  }
  formatearFecha(fecha: string): string {
    if(!fecha) return '';
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

}