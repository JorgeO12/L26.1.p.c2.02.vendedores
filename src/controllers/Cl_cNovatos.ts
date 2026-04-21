import { I_vNovatos } from "../interfaces/I_vNovatos.js";
import Cl_mNovatos from "../models/Cl_mNovatos.js";


export default class Cl_cNovatos {
    private vista: I_vNovatos;
    private callback!: (vendedorNovato: Cl_mNovatos | null) => void; 

    constructor(vista: I_vNovatos) {
        this.vista = vista;
        this.vista.onAceptar(() => this.Aceptar());
        this.vista.onCancelar(() => this.Cancelar());
    }

    solicitarVendedorNovato(callback: (vendedorNovato: Cl_mNovatos | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }
        private Cancelar(): void {
        this.callback(null);
        this.vista.ocultar();
    }

    private Aceptar(): void {
        let novato = new Cl_mNovatos({ ventas: this.vista.ventas, 
            clientes: this.vista.clientes, 
            sueldoMinimo: this.vista.sueldoMinimo});

        this.vista.reportar({ bono: novato.bono, pagarMensual: novato.pagarMensual });

        this.callback(novato);

    }

   
}