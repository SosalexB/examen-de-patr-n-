import { Observador } from './Observador';

export class AppMovil implements Observador {
    public actualizar(temperatura: number): void {
        console.log(`[📱 App Móvil] Alerta de clima: La temperatura actual es de ${temperatura}°C`);
    }
}
