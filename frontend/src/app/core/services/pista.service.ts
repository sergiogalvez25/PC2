import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Pista } from "../models/pista.model";

@Injectable({
    providedIn: 'root'
})
export class PistaService {
    private apiUrl = 'http://localhost:8000/api';

    constructor(private http: HttpClient) { }

    getPistasDisponibles(pabellonId: number, fecha: string, hora: string): Observable<Pista[]> {
        const params = new HttpParams()
            .set('fecha', fecha)
            .set('hora', hora);
        return this.http.get<Pista[]>(
            `${this.apiUrl}/pabellones/${pabellonId}/disponibilidad`,
            { params }
        );
    }





}