class CuentaBancaria {
    readonly titular: string;
    private saldo: number;
    private historial: string[];

    constructor(titular: string, saldoInicial: number){
        this.titular = titular;
        this.saldo = saldoInicial;
        this.historial = [];
    }

    depositar(monto: number){
        if (monto <=0){
            throw new Error ('El monto debe ser mayor a 0');
        }
        this.saldo -= monto;
        this.historial.push('retiro -${monto}');
    }

    consultarSaldo (): number{
        return this.saldo;
    }

    obtenerHistorial(): string[] {
        return [...this.historial];
    }
}                                         