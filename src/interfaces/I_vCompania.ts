export interface I_vCompania {

    onVendedorExperto(callback: () => void): void;
    onVendedorNovato(callback: () => void): void;
    reportar({promedioExpertos}: { promedioExpertos: number }): void;
    
}