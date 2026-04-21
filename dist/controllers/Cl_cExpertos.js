import Cl_mExpertos from "../models/Cl_mExpertos.js";
export default class Cl_cExpertos {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.Aceptar());
        this.vista.onCancelar(() => this.Cancelar());
    }
    solicitarVendedorExperto(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    Aceptar() {
        let experto = new Cl_mExpertos({ ventas: this.vista.ventas,
            clientes: this.vista.clientes,
            montoAnual: this.vista.montoAnual });
        this.vista.reportar({ montoMensual: experto.montoMensual,
            bono: experto.bono,
            pagarMensual: experto.pagarMensual });
        this.callback(experto);
    }
    Cancelar() {
        this.callback(null);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cExpertos.js.map