class Persona {
    private readonly dni: string;
    nombre: string;
    private _edad: number = 0;
    private _email: string = "";

    constructor(dni: string, nombre: string, edad: number, email: string) {
        this.dni = dni;
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
    }

    set edad(valor: number) {
        if (valor < 0 || valor > 120) {
            throw new Error("La edad debe estar entre 0 y 120");
        }

        this._edad = valor;
    }

    get edad(): number {
        return this._edad;
    }

    set email(valor: string) {
        if (!valor.includes("@")) {
            throw new Error("Debe contener @ el email");
        }

        this._email = valor;
    }

    get email(): string {
        return this._email;
    }


    get esMayorDeEdad(): boolean{
        return this.edad >= 18;
    }


    get datosPublicos(): string {
        return `${this.nombre} - Mayor de edad: ${this.esMayorDeEdad}`;
    }
}