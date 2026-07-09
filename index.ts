import { EstacionClimatica } from './EstacionClimatica';
import { AppMovil } from './AppMovil';
import { PanelAutopista } from './PanelAutopista';

// 1. Instanciar la estación meteorológica
const estacion = new EstacionClimatica();

// 2. Instanciar los dispositivos
const app = new AppMovil();
const panel = new PanelAutopista();
const appweb = new  appweb();
// 3. Vincular ambos dispositivos a la estación
estacion.registrarObservador(app);
estacion.registrarObservador(panel);

// 4. Simulación: Cambiar la temperatura dos veces
estacion.setTemperatura(24.5);
estacion.setTemperatura(28.0);
