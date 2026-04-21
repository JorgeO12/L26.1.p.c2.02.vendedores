import Cl_mVendedor from "./Cl_mVendedor.js";
export default class Cl_mNovatos extends Cl_mVendedor {
    _sueldoMinimo;
    constructor({ ventas, clientes, sueldoMinimo }) {
        super({ ventas, clientes, tipo: "Novato" });
        this._sueldoMinimo = sueldoMinimo;
    }
    set sueldoMinimo(value) {
        this._sueldoMinimo = value;
    }
    get sueldoMinimo() {
        return this._sueldoMinimo;
    }
    get bono() {
        return this.rendimiento * 10;
    }
    get pagarMensual() {
        return this._sueldoMinimo + this.bono;
    }
}
//# sourceMappingURL=Cl_mNovatos.js.map