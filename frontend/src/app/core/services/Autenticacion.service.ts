import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable, tap } from "rxjs";
import { User } from "../models/user.model";

interface AutenticacionRespuesta {
    user: User;
    token: string;
}
@Injectable({
    providedIn: 'root'
})

export class AutenticacionService {
    private apiUrl = 'http://localhost:8000/api';

    constructor(private http: HttpClient) { }
    // Usar el tap para recibir la respuesta del backend y guardar la sesion directamente
    login(email: string, password: string): Observable<AutenticacionRespuesta> {
        return this.http.post<AutenticacionRespuesta>(`${this.apiUrl}/login`,
            { email: email, password: password }).pipe(
                tap(respuesta => this.guardarSesion(respuesta))

            );
    }
    register(user: { name: string, email: string, password: string, password_confirmation: string }): Observable<AutenticacionRespuesta> {
        return this.http.post<AutenticacionRespuesta>(`${this.apiUrl}/register`, {
            name: user.name,
            email: user.email,
            password: user.password,
            password_confirmation: user.password_confirmation
        }).pipe(
            tap(respuesta => this.guardarSesion(respuesta))
        );
    }
    logout(): Observable<any> {
        return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
            tap(() => this.eliminarSesion())
        );
    }

    // gestion de la sesion
    getUser(): User | null {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
    getToken(): string | null {
        return localStorage.getItem('token');
    }
    isLoggedIn(): boolean {
        return !!this.getToken();
    }
    // funciones privadas


    private guardarSesion(respuesta: AutenticacionRespuesta): void {
        localStorage.setItem('user', JSON.stringify(respuesta.user));
        localStorage.setItem('token', respuesta.token);
    }
    private eliminarSesion(): void {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }

}
