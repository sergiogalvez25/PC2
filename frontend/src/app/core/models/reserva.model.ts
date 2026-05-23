
import { Pista } from './pista.model';
import { User } from './user.model';

export interface Reserva {
    id: number;
    fecha: string;
    hora_inicio: string;
    hora_fin: string;
    estado: 'pendiente' | 'confirmada' | 'cancelada';
    precio: number;
    pista?: Pista;
    usuario?: User;

}