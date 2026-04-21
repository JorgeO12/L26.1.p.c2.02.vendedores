import { I_vExpertos } from "../interfaces/I_vExpertos.js";
import Cl_mExpertos from "../models/Cl_mExpertos.js";

export default class Cl_cExpertos {
    private vista: I_vExpertos;
    private callback!: (vendedorExperto: Cl_mExpertos | null) => void;
    constructor(vista: I_vExpertos) {
        this.vista = vista;
        this.vista.onAceptar(() => this.Aceptar());
        this.vista.onCancelar(() => this.Cancelar());
    }
    solicitarVendedorExperto(callback: (vendedorExperto: Cl_mExpertos | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }
    private Aceptar() {
        let experto = new Cl_mExpertos({ ventas: this.vista.ventas,
            clientes: this.vista.clientes,
            montoAnual: this.vista.montoAnual });

        this.vista.reportar({ montoMensual: experto.montoMensual,
            bono: experto.bono,
            pagarMensual: experto.pagarMensual });

        this.callback(experto);
        
    }
    private Cancelar() {
        this.callback(null);
        this.vista.ocultar();
    }
}