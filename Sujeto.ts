import { Observador } from './Observador';

export interface Sujeto {
    registrarObservador(o: Observador): void;
    removerObservador(o: Observador): void;
    notificarObservadores(): void;
}