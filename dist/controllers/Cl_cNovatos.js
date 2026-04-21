import Cl_mNovatos from "../models/Cl_mNovatos.js";
export default class Cl_cNovatos {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.Aceptar());
        this.vista.onCancelar(() => this.Cancelar());
    }
    solicitarVendedorNovato(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    Cancelar() {
        this.callback(null);
        this.vista.ocultar();
    }
    Aceptar() {
        let novato = new Cl_mNovatos({ ventas: this.vista.ventas,
            clientes: this.vista.clientes,
            sueldoMinimo: this.vista.sueldoMinimo });
        this.vista.reportar({ bono: novato.bono, pagarMensual: novato.pagarMensual });
        this.callback(novato);
    }
}
//# sourceMappingURL=Cl_cNovatos.js.map