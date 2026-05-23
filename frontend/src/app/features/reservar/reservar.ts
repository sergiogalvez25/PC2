import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PabellonService } from '../../core/services/pabellon.service';
import { PistaService } from '../../core/services/pista.service';
import { ReservaService } from '../../core/services/reserva.service';
import { Pabellon } from '../../core/models/pabellon.model';
import { Pista } from '../../core/models/pista.model';
import { Reserva } from '../../core/models/reserva.model';

// Interfaz para los días del selector de fecha
interface Dia {
  fecha: string;
  diaSemana: string;
  numeroDia: number;
  mes: string;
}

@Component({
  selector: 'app-reservar',
  templateUrl: './reservar.html',
  styleUrl: './reservar.css',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    FormsModule,    // para [(ngModel)] del email
  ]
})
export class Reservar implements OnInit {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1️⃣ VARIABLES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  // Datos del backend
  pabellones: Pabellon[] = [];
  pistasDisponibles: Pista[] = [];

  // Selecciones del usuario
  pabellonSeleccionado: Pabellon | null = null;
  fechaSeleccionada: string = '';
  horaSeleccionada: string = '';
  horaFin: string = '';
  pistaSeleccionada: Pista | null = null;
  emailConfirmacion: string = '';

  // Datos generados
  diasDisponibles: Dia[] = [];
  horasDisponibles: string[] = [];

  // Estados
  cargando: boolean = false;
  error: string = '';

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 2️⃣ SERVICIOS INYECTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  constructor(
    private pabellonService: PabellonService,
    private pistaService: PistaService,
    private reservaService: ReservaService,
    private router: Router,
    private route: ActivatedRoute,  // para leer queryParams
    private cdr: ChangeDetectorRef
  ) { }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 3️⃣ SE EJECUTA AL CARGAR EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ngOnInit(): void {
    this.cargarPabellones();
    this.generarDias();

    // Si viene desde Inicio con un pabellonId
    this.route.queryParams.subscribe(params => {
      if (params['pabellonId']) {
        const id = parseInt(params['pabellonId']);
        const pabellon = this.pabellones.find(p => p.id === id);
        if (pabellon) this.seleccionarPabellon(pabellon);
      }
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 4️⃣ CARGAR PABELLONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  cargarPabellones(): void {
    this.pabellonService.getPabellones().subscribe({
      next: (respuesta: any) => {
        this.pabellones = respuesta.data;
        console.log(this.pabellones);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Error al cargar los pabellones';
        console.error(err);
      }
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 5️⃣ GENERAR LOS PRÓXIMOS 7 DÍAS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  generarDias(): void {
    const diasSemana = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
    const meses = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN',
      'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

    for (let i = 0; i < 7; i++) {
      const fecha = new Date();
      fecha.setDate(fecha.getDate() + i);

      this.diasDisponibles.push({
        fecha: fecha.toISOString().split('T')[0], // formato YYYY-MM-DD
        diaSemana: i === 0 ? 'HOY' : diasSemana[fecha.getDay()],
        numeroDia: fecha.getDate(),
        mes: meses[fecha.getMonth()]
      });
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 6️⃣ GENERAR HORAS SEGÚN EL PABELLÓN
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  generarHoras(): void {
    if (!this.pabellonSeleccionado) return;

    const horaApertura = parseInt(this.pabellonSeleccionado.hora_apertura.split(':')[0]);
    const horaCierre = parseInt(this.pabellonSeleccionado.hora_cierre.split(':')[0]);

    this.horasDisponibles = [];

    for (let hora = horaApertura; hora < horaCierre; hora++) {
      this.horasDisponibles.push(`${hora.toString().padStart(2, '0')}:00`);
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 7️⃣ SELECCIONAR PABELLÓN
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  seleccionarPabellon(pabellon: Pabellon): void {
    this.pabellonSeleccionado = pabellon;
    // Resetear selecciones siguientes
    this.fechaSeleccionada = '';
    this.horaSeleccionada = '';
    this.pistaSeleccionada = null;
    this.pistasDisponibles = [];
    this.generarHoras();
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 8️⃣ SELECCIONAR FECHA
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  seleccionarFecha(fecha: string): void {
    this.fechaSeleccionada = fecha;
    // Resetear selecciones siguientes
    this.horaSeleccionada = '';
    this.pistaSeleccionada = null;
    this.pistasDisponibles = [];
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 9️⃣ SELECCIONAR HORA → CARGAR PISTAS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  seleccionarHora(hora: string): void {
    this.horaSeleccionada = hora;
    this.pistaSeleccionada = null;

    // Calcular hora fin (+1 hora)
    const horaNum = parseInt(hora.split(':')[0]);
    this.horaFin = `${(horaNum + 1).toString().padStart(2, '0')}:00`;

    // Cargar pistas disponibles del backend
    this.pistaService.getPistasDisponibles(
      this.pabellonSeleccionado!.id,
      this.fechaSeleccionada,
      hora
    ).subscribe({
      next: (respuesta: any) => {
        this.pistasDisponibles = respuesta.data;
        console.log('pistas disponibles', this.pistasDisponibles);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Error al cargar las pistas disponibles';
        console.error(err);
      }
    });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 🔟 SELECCIONAR PISTA
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  seleccionarPista(pista: Pista): void {
    this.pistaSeleccionada = pista;
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1️⃣1️⃣ CONFIRMAR RESERVA
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  confirmarReserva(): void {
    if (!this.pistaSeleccionada || !this.emailConfirmacion) return;

    const reserva: any = {
      pista_id: this.pistaSeleccionada.id,
      fecha: this.fechaSeleccionada,
      hora_inicio: this.horaSeleccionada,
      hora_fin: this.horaFin,
    };

    this.reservaService.crearReserva(reserva).subscribe({
      next: () => {
        this.router.navigate(['/perfil']);
      },
      error: (err) => {
        this.error = 'Error al crear la reserva';
        console.error(err);
      }
    });
  }
}