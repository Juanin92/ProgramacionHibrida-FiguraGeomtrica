export abstract class FiguraGeometrica {
    private nombre: string;

    constructor(nombre: string){
        this.nombre = nombre;
    }

    getnombre(): string{
        return this.nombre;
    }

    abstract calcularPerimetro(): number;
}