import { Sujeto } from './Sujeto';
import { Observador } from './Observador';

export class EstacionClimatica implements Sujeto {
    private temperatura!: number;
    private observadores: Observador[] = [];

    public registrarObservador(o: Observador): void {
        this.observadores.push(o);
    }

    public removerObservador(o: Observador): void {
        const indice = this.observadores.indexOf(o);
        if (indice !== -1) {
            this.observadores.splice(indice, 1);
        }
    }

    public notificarObservadores(): void {
        for (const observador of this.observadores) {
            observador.actualizar(this.temperatura);
        }
    }

    public setTemperatura(nuevaTemperatura: number): void {
        console.log(`\n>> [Estación Central] La temperatura cambió a: ${nuevaTemperatura}°C <<`);
        this.temperatura = nuevaTemperatura;
        this.notificarObservadores();
    }
}
