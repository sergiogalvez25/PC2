import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Pista } from "../models/pista.model";
import { Reserva } from "../models/reserva.model";

@Injectable({
    providedIn: 'root'
})

export class ReservaService {
    private apiUrl = 'http://localhost:8000/api';

    constructor(private http: HttpClient) { }

    getReservas(): Observable<Reserva[]> {
        return this.http.get<Reserva[]>(`${this.apiUrl}/reservas`);
    }


    getReserva(id: number): Observable<Reserva> {
        return this.http.get<Reserva>(`${this.apiUrl}/reservas/${id}`);
    }

    crearReserva(reserva: Reserva): Observable<Reserva> {
        return this.http.post<Reserva>(`${this.apiUrl}/reservas`, reserva);
    }
    eliminarReserva(reserva: Reserva): Observable<Reserva> {
        return this.http.put<Reserva>(
            `${this.apiUrl}/reservas/${reserva.id}`,
            { estado: 'cancelada' }
        );
    }

}