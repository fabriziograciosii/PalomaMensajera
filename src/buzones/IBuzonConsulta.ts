import { TipoBandeja } from '../bandejas/TipoBandeja';
import { ICorreoConsulta } from '../correos/ICorreoConsulta';


// I DE SOLID (segregación de interfaces): interfaz chica, solo lectura (obtenerCorreos)
export interface IBuzonConsulta {
    obtenerCorreos(tipo: TipoBandeja): ReadonlyArray<ICorreoConsulta>;
}