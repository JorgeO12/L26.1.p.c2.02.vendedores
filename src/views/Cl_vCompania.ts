import { I_vCompania } from "../interfaces/I_vCompania.js";

export default class Cl_vCompania implements I_vCompania {
    vista: HTMLElement;
    btnVendedorExperto: HTMLButtonElement;
    btnVendedorNovato: HTMLButtonElement;
    lblPromedioExpertos: HTMLLabelElement;

    constructor() {
        this.vista = document.getElementById("compania") as HTMLElement;
        this.btnVendedorExperto = document.getElementById("compania_vendedorExperto") as HTMLButtonElement;
        this.btnVendedorNovato = document.getElementById("compania_vendedorNovato") as HTMLButtonElement;
        this.lblPromedioExpertos = document.getElementById("compania_promedioExpertos") as HTMLLabelElement;
        this.mostrar();
    }
    
    onVendedorExperto(callback: () => void): void {
        this.btnVendedorExperto.onclick = () => callback();
    }
    onVendedorNovato(callback: () => void): void {
        this.btnVendedorNovato.onclick = () => callback();
    }

    reportar({ promedioExpertos }: { promedioExpertos: number; }): void {
        this.lblPromedioExpertos.textContent = `$${promedioExpertos.toFixed(2)}`;
    }
    mostrar(): void {
        this.vista.hidden = false;
    }    
    ocultar(): void {
        this.vista.hidden = true;
    }
}