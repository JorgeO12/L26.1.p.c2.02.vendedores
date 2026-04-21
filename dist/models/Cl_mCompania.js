export default class Cl_mCompania {
    _contExpertos;
    _acumPagoExpertos;
    constructor() {
        this._contExpertos = 0;
        this._acumPagoExpertos = 0;
    }
    procesar(vendedor) {
        if (vendedor.tipo === "Experto") {
            this._contExpertos++;
            this._acumPagoExpertos += vendedor.pagarMensual;
        }
    }
    get promedioExpertos() {
        return this._contExpertos > 0 ? this._acumPagoExpertos / this._contExpertos : 0;
    }
}
//# sourceMappingURL=Cl_mCompania.js.map