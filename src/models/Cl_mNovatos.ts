import Cl_mVendedor from "./Cl_mVendedor.js";

export default class Cl_mNovatos extends Cl_mVendedor {
    private _sueldoMinimo: number;

    constructor({ ventas, clientes, sueldoMinimo }: { ventas: number; clientes: number; sueldoMinimo: number; }) {
        super({ ventas, clientes, tipo: "Novato" });
        this._sueldoMinimo = sueldoMinimo;
    }

    set sueldoMinimo(value: number) {
        this._sueldoMinimo = value;
    }

    get sueldoMinimo(): number {
        return this._sueldoMinimo;
    }

    get bono(): number {
        return this.rendimiento * 10;
    }

    get pagarMensual(): number {
        return this._sueldoMinimo + this.bono;
    
    }
}