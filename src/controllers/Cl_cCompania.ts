import { I_vCompania } from "../interfaces/I_vCompania.js";
import Cl_mCompania from "../models/Cl_mCompania.js";
import Cl_cExpertos from "./Cl_cExpertos.js";
import Cl_cNovatos from "./Cl_cNovatos.js";

export default class Cl_cCompania {
    private mCompania: Cl_mCompania = new Cl_mCompania();
    private vCompania: I_vCompania;
    private controladorExperto: Cl_cExpertos;
    private controladorNovato: Cl_cNovatos;

    constructor(vista: I_vCompania, controladorExperto: Cl_cExpertos, controladorNovato: Cl_cNovatos) {
        this.vCompania = vista;
        this.controladorExperto = controladorExperto;
        this.controladorNovato = controladorNovato;

        this.vCompania.onVendedorExperto(() => this.solicitarVendedorExperto());
        this.vCompania.onVendedorNovato(() => this.solicitarVendedorNovato());
    }

    solicitarVendedorExperto() {
        this.controladorExperto.solicitarVendedorExperto((vendedorExperto) => {
            if (vendedorExperto) {
                this.mCompania.procesar(vendedorExperto);
                this.vCompania.reportar({ promedioExpertos: this.mCompania.promedioExpertos });
            }
        });
    }

    solicitarVendedorNovato() {
        this.controladorNovato.solicitarVendedorNovato((vendedorNovato) => {
            if (vendedorNovato) {
                this.mCompania.procesar(vendedorNovato);
                this.vCompania.reportar({ promedioExpertos: this.mCompania.promedioExpertos });
            }
        });
    }
}