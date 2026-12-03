import { TipoBandeja } from '../bandejas/TipoBandeja';
import { Correo } from '../correos/Correo';
import { IBuzonConsulta } from './IBuzonConsulta';


// HERENCIA: IBuzon extiende de IBuzonConsulta, sumandole agregar/quitar (escritura) a lo que ya tenía (lectura)
export interface IBuzon extends IBuzonConsulta {
    agregar(correo: Correo, tipo: TipoBandeja): boolean;
    quitar(correo: Correo, tipo: TipoBandeja): boolean;
}