import Cl_mVendedor from "./Cl_mVendedor.js";
export default class Cl_mExpertos extends Cl_mVendedor {
    _montoAnual;
    constructor({ ventas, clientes, montoAnual }) {
        super({ ventas, clientes, tipo: "Experto" });
        this._montoAnual = montoAnual;
    }
    set montoAnual(value) {
        this._montoAnual = value;
    }
    get montoAnual() {
        return this._montoAnual;
    }
    get montoMensual() {
        return this._montoAnual / 12;
    }
    get bono() {
        return (this.rendimiento * 2) * 100;
    }
    get pagarMensual() {
        return this.montoMensual + this.bono;
    }
}
//# sourceMappingURL=Cl_mExpertos.js.map