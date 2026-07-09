import { Observador } from './Observador';

export class AppWeb implements Observador {
    public actualizar(temperatura: number): void {
        console.log(`[📱 App web] Alerta de clima: La temperatura actual es de ${temperatura}°C`);
    }
}
