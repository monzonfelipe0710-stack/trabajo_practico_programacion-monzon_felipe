abstract class Empleado {
    nombre: string;
    antiguedad: number;

    constructor(nombre: string, antiguedad: number){
        this.nombre = nombre;
        this.antiguedad = antiguedad;
    }

    abstract calcularSueldo(): number;
}

class EmpleadoFijo extends Empleado {
    salarioBase: number;

    constructor(nombre: string, antiguedad: number, salarioBase: number){
        super(nombre, antiguedad);
        this.salarioBase = salarioBase;
    }

    calcularSueldo(): number {
        return this.salarioBase;
    }
}

class EmpleadoPorHoras extends Empleado {
    horasTrabajadas: number;
    valorHora: number;

    constructor(nombre: string, antiguedad: number, horasTrabajadas: number, valorHora: number){
        super(nombre, antiguedad);
        this.horasTrabajadas = horasTrabajadas;
        this.valorHora = valorHora;
    }

    calcularSueldo(): number {
        return this.horasTrabajadas * this.valorHora;
    }
}

class EmpleadoPorComision extends Empleado {
    ventasDelMes: number; 
    porcentajeComision: number;

    constructor(
        nombre: string,
        antiguedad: number,
        ventasDelMes: number,
        porcentajeComision: number
    ){
        super(nombre, antiguedad);
        this.ventasDelMes = ventasDelMes;
        this.porcentajeComision = porcentajeComision;
    }

    calcularSueldo(): number {
        return this.ventasDelMes * this.porcentajeComision;
    }
}


const empleados: Empleado[] = [
    new EmpleadoFijo('Juan', 5, 50000),
    new EmpleadoPorHoras('Ana', 2, 160, 200),
    new EmpleadoPorComision('Luis', 3, 100000, 0.1)
];

for (const empleado of empleados) {
    console.log(empleado.calcularSueldo());
}