import { Pista } from './pista.model';

export interface Pabellon {
    id: number;
    nombre_pabellon: string;
    hora_apertura: string;
    hora_cierre: string;
    pistas?: Pista[];


}