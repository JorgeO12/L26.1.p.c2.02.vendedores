import { I_vExpertos } from "../interfaces/I_vExpertos.js";

export default class Cl_vExpertos implements I_vExpertos {
    vista: HTMLElement;
    inVentas: HTMLInputElement;
    inClientes: HTMLInputElement;
    inMontoAnual: HTMLInputElement;
    btnAceptar: HTMLButtonElement;
    btnCancelar: HTMLButtonElement;
    lblmontoMensual: HTMLLabelElement;
    lblBono: HTMLLabelElement;
    lblPagarMensual: HTMLLabelElement;

    constructor() {
        this.vista = document.getElementById("expertos") as HTMLElement;
        this.inVentas = document.getElementById("expertos_ventas") as HTMLInputElement;
        this.inClientes = document.getElementById("expertos_clientes") as HTMLInputElement;
        this.inMontoAnual = document.getElementById("expertos_montoAnual") as HTMLInputElement;
        this.btnAceptar = document.getElementById("expertos_aceptar") as HTMLButtonElement;
        this.btnCancelar = document.getElementById("expertos_cancelar") as HTMLButtonElement;
        this.lblmontoMensual = document.getElementById("expertos_montoMensual") as HTMLLabelElement;
        this.lblBono = document.getElementById("expertos_bono") as HTMLLabelElement;
        this.lblPagarMensual = document.getElementById("expertos_pagarMensual") as HTMLLabelElement;
    }

    get ventas(): number {
        return +this.inVentas.value;
    }

    get clientes(): number {
        return +this.inClientes.value;
    }

    get montoAnual(): number {
        return +this.inMontoAnual.value;
    }

    onAceptar(callback: () => void): void {
        this.btnAceptar.onclick = () => callback();
    }
    onCancelar(callback: () => void): void {
        this.btnCancelar.onclick = () => callback();
    }

    reportar({ montoMensual, bono, pagarMensual }: { montoMensual: number; bono: number; pagarMensual: number; }): void {
        this.lblmontoMensual.textContent = `$${montoMensual.toFixed(2)}`;
        this.lblBono.textContent = `$${bono.toFixed(2)}`;
        this.lblPagarMensual.textContent = `$${pagarMensual.toFixed(2)}`;
    }

    mostrar(): void {
        this.vista.hidden = false;
    }
    ocultar(): void {
        this.vista.hidden = true;
    }
}