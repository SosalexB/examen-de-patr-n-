import { Observador } from './Observador';

export class PanelAutopista implements Observador {
    public actualizar(temperatura: number): void {
        console.log(`[🛣️ Panel Autopista] Conduzca con precaución. Temperatura: ${temperatura}°C`);
    }
}