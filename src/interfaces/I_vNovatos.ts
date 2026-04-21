export interface I_vNovatos {
    get ventas(): number;
    get clientes(): number;
    get sueldoMinimo(): number;
    
    reportar({ bono, pagarMensual }: { bono: number; pagarMensual: number }): void;

    mostrar(): void;
    ocultar(): void;

    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}