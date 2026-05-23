import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PabellonService } from '../../core/services/pabellon.service';
import { Pabellon } from '../../core/models/pabellon.model';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
  standalone: true,
  imports: [
    RouterLink,     // para routerLink en el HTML
    CommonModule,   // para @for y @if
  ]
})
export class Inicio implements OnInit {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1️⃣ VARIABLES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  pabellones: Pabellon[] = [];
  cargando: boolean = false;
  error: string = '';

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 2️⃣ SERVICIOS INYECTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  constructor(
    private pabellonService: PabellonService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 3️⃣ SE EJECUTA AL CARGAR EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ngOnInit(): void {
    this.cargarPabellones();
    console.log("pabellones", this.pabellones);
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 4️⃣ CARGAR PABELLONES DEL BACKEND
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  cargarPabellones(): void {
    this.cargando = true;

    this.pabellonService.getPabellones().subscribe({
      next: (respuesta: any) => {
        this.pabellones = respuesta.data;
        console.log(this.pabellones);
        this.cdr.detectChanges();
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los pabellones';
        this.cargando = false;
        console.error(err);
      }
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 5️⃣ NAVEGAR A RESERVAR
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  irAReservar(pabellonId: number): void {
    this.router.navigate(['/reservar'], {
      queryParams: { pabellonId }
    });
  }
}