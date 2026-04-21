export default class Cl_vNovatos {
    vista;
    inVentas;
    inClientes;
    inSueldoMinimo;
    btnAceptar;
    btnCancelar;
    lblBono;
    lblPagarMensual;
    constructor() {
        this.vista = document.getElementById("novatos");
        this.inVentas = document.getElementById("novatos_ventas");
        this.inClientes = document.getElementById("novatos_clientes");
        this.inSueldoMinimo = document.getElementById("novatos_sueldoMinimo");
        this.btnAceptar = document.getElementById("novatos_aceptar");
        this.btnCancelar = document.getElementById("novatos_cancelar");
        this.lblBono = document.getElementById("novatos_bono");
        this.lblPagarMensual = document.getElementById("novatos_pagarMensual");
    }
    get ventas() {
        return +this.inVentas.value;
    }
    get clientes() {
        return +this.inClientes.value;
    }
    get sueldoMinimo() {
        return +this.inSueldoMinimo.value;
    }
    onAceptar(callback) {
        this.btnAceptar.onclick = () => callback();
    }
    onCancelar(callback) {
        this.btnCancelar.onclick = () => callback();
    }
    reportar({ bono, pagarMensual }) {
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
//# sourceMappingURL=Cl_vNovatos.js.map