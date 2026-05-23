import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Pabellon } from "../models/pabellon.model";
import { Pista } from "../models/pista.model";

@Injectable({
    providedIn: 'root'
})

export class PabellonService {
    private apiUrl = 'http://localhost:8000/api';

    constructor(private http: HttpClient) { }

    getPabellones(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/pabellones`);
    }
    getPabellon(id: number): Observable<Pabellon> {
        return this.http.get<Pabellon>(`${this.apiUrl}/pabellones/${id}`);
    }


}
