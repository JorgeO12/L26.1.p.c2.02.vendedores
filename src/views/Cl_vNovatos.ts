import { I_vNovatos } from "../interfaces/I_vNovatos.js";

export default class Cl_vNovatos implements I_vNovatos {
    vista: HTMLElement;
    inVentas: HTMLInputElement;
    inClientes: HTMLInputElement;
    inSueldoMinimo: HTMLInputElement;
    btnAceptar: HTMLButtonElement;
    btnCancelar: HTMLButtonElement;
    lblBono: HTMLLabelElement;
    lblPagarMensual: HTMLLabelElement;

    constructor() {
        this.vista = document.getElementById("novatos") as HTMLElement;
        this.inVentas = document.getElementById("novatos_ventas") as HTMLInputElement;
        this.inClientes = document.getElementById("novatos_clientes") as HTMLInputElement;
        this.inSueldoMinimo = document.getElementById("novatos_sueldoMinimo") as HTMLInputElement;
        this.btnAceptar = document.getElementById("novatos_aceptar") as HTMLButtonElement;
        this.btnCancelar = document.getElementById("novatos_cancelar") as HTMLButtonElement;
        this.lblBono = document.getElementById("novatos_bono") as HTMLLabelElement;
        this.lblPagarMensual = document.getElementById("novatos_pagarMensual") as HTMLLabelElement;
    }

    get ventas(): number {
        return +this.inVentas.value;
    }
    get clientes(): number {
        return +this.inClientes.value;
    }
    get sueldoMinimo(): number {
        return +this.inSueldoMinimo.value;
    }

    onAceptar(callback: () => void): void {
        this.btnAceptar.onclick = () => callback();
    }
    onCancelar(callback: () => void): void {
        this.btnCancelar.onclick = () => callback();
    }
    
    reportar({ bono, pagarMensual }: { bono: number; pagarMensual: number; }): void {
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
