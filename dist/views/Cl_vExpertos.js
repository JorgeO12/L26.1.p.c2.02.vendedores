export default class Cl_vExpertos {
    vista;
    inVentas;
    inClientes;
    inMontoAnual;
    btnAceptar;
    btnCancelar;
    lblmontoMensual;
    lblBono;
    lblPagarMensual;
    constructor() {
        this.vista = document.getElementById("expertos");
        this.inVentas = document.getElementById("expertos_ventas");
        this.inClientes = document.getElementById("expertos_clientes");
        this.inMontoAnual = document.getElementById("expertos_montoAnual");
        this.btnAceptar = document.getElementById("expertos_aceptar");
        this.btnCancelar = document.getElementById("expertos_cancelar");
        this.lblmontoMensual = document.getElementById("expertos_montoMensual");
        this.lblBono = document.getElementById("expertos_bono");
        this.lblPagarMensual = document.getElementById("expertos_pagarMensual");
    }
    get ventas() {
        return +this.inVentas.value;
    }
    get clientes() {
        return +this.inClientes.value;
    }
    get montoAnual() {
        return +this.inMontoAnual.value;
    }
    onAceptar(callback) {
        this.btnAceptar.onclick = () => callback();
    }
    onCancelar(callback) {
        this.btnCancelar.onclick = () => callback();
    }
    reportar({ montoMensual, bono, pagarMensual }) {
        this.lblmontoMensual.textContent = `$${montoMensual.toFixed(2)}`;
        this.lblBono.textContent = `$${bono.toFixed(2)}`;
        this.lblPagarMensual.textContent = `$${pagarMensual.toFixed(2)}`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vExpertos.js.map