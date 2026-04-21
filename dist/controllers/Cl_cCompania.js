import Cl_mCompania from "../models/Cl_mCompania.js";
export default class Cl_cCompania {
    mCompania = new Cl_mCompania();
    vCompania;
    controladorExperto;
    controladorNovato;
    constructor(vista, controladorExperto, controladorNovato) {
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
//# sourceMappingURL=Cl_cCompania.js.map