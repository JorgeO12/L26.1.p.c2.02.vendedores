export default class Cl_mVendedor {
    private _ventas: number;
    private _clientes: number;
    private _tipo: string;

    constructor({ ventas, clientes, tipo }: { ventas: number; clientes: number; tipo: string }) {
        this._ventas = ventas;
        this._clientes = clientes;
        this._tipo = tipo;
    }

    set ventas(value: number) {
        this._ventas = value;
    }

    get ventas(): number {
        return this._ventas;
    }
    set clientes(value: number) {
        this._clientes = value;
    }

    get clientes(): number {
        return this._clientes;
    }

    set tipo(value: string) {
        this._tipo = value;
    }

    get tipo(): string {
        return this._tipo;
    }

    get pagarMensual(): number {
        return 0;
    }

    get rendimiento(): number {
        return this._ventas / this._clientes * 10;
    }
}