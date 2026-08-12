class Producto {
    nombre: string;
    precio: number;
    categoria: string;
    stock: number;

    constructor(nombre: string, precio: number, categoria: string, stock: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    describir(): string {
        return `${this.nombre} (${this.categoria}): $${this.precio} - ${this.stock} unidades`;
    }

    hayStock(cantidad: number): boolean {
        return this.stock >= cantidad;
    }

    venderUnidades(cantidad: number): void {
        if (this.hayStock(cantidad)){
            this.stock -= cantidad;
        } else {
            console.log('No hay suficiente stock de este producto.');
        }
    }

    aplicarDescuento(porcentaje: number): number {
        const descuento = this.precio * porcentaje/100;
        return this.precio - descuento;
    }
}
