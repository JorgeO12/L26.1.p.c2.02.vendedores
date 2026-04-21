export default class Cl_mVendedor {
    _ventas;
    _clientes;
    _tipo;
    constructor({ ventas, clientes, tipo }) {
        this._ventas = ventas;
        this._clientes = clientes;
        this._tipo = tipo;
    }
    set ventas(value) {
        this._ventas = value;
    }
    get ventas() {
        return this._ventas;
    }
    set clientes(value) {
        this._clientes = value;
    }
    get clientes() {
        return this._clientes;
    }
    set tipo(value) {
        this._tipo = value;
    }
    get tipo() {
        return this._tipo;
    }
    get pagarMensual() {
        return 0;
    }
    get rendimiento() {
        return this._ventas / this._clientes * 10;
    }
}
//# sourceMappingURL=Cl_mVendedor.js.map