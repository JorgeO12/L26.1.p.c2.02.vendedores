import Cl_mVendedor from "./Cl_mVendedor.js";

export default class Cl_mCompania {
    private _contExpertos: number;
    private _acumPagoExpertos: number;

    constructor() {
        this._contExpertos = 0;
        this._acumPagoExpertos = 0;
    }

    procesar(vendedor: Cl_mVendedor): void {
        if (vendedor.tipo === "Experto") {
            this._contExpertos++;
            this._acumPagoExpertos += vendedor.pagarMensual;
        }
    }

    get promedioExpertos(): number {
        return this._contExpertos > 0 ? this._acumPagoExpertos / this._contExpertos : 0;
    }
}