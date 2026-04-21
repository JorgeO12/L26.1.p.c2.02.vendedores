import Cl_mVendedor from "./Cl_mVendedor.js";

export default class Cl_mExpertos extends Cl_mVendedor {
    private _montoAnual: number;

    constructor({ ventas, clientes, montoAnual}: { ventas: number; clientes: number; montoAnual: number; }) {
        super({ ventas, clientes, tipo: "Experto" });
        this._montoAnual = montoAnual;
    }

    set montoAnual(value: number) {
        this._montoAnual = value;
    }

    get montoAnual(): number {
        return this._montoAnual;
    }

    get montoMensual(): number {
        return this._montoAnual / 12;
    }
    
    get bono(): number {
        return (this.rendimiento * 2) * 100;
    }

    get pagarMensual(): number {
        return this.montoMensual + this.bono;
    }
}