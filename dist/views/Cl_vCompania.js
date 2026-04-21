export default class Cl_vCompania {
    vista;
    btnVendedorExperto;
    btnVendedorNovato;
    lblPromedioExpertos;
    constructor() {
        this.vista = document.getElementById("compania");
        this.btnVendedorExperto = document.getElementById("compania_vendedorExperto");
        this.btnVendedorNovato = document.getElementById("compania_vendedorNovato");
        this.lblPromedioExpertos = document.getElementById("compania_promedioExpertos");
        this.mostrar();
    }
    onVendedorExperto(callback) {
        this.btnVendedorExperto.onclick = () => callback();
    }
    onVendedorNovato(callback) {
        this.btnVendedorNovato.onclick = () => callback();
    }
    reportar({ promedioExpertos }) {
        this.lblPromedioExpertos.textContent = `$${promedioExpertos.toFixed(2)}`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vCompania.js.map