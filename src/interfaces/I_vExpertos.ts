export interface I_vExpertos {
    get ventas(): number;
    get clientes(): number;
    get montoAnual(): number;

    reportar({ montoMensual, bono, pagarMensual }: 
        { montoMensual: number; bono: number; pagarMensual: number }): void;

    mostrar(): void;
    ocultar(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}