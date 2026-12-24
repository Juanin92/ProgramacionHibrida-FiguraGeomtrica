import { FiguraGeometrica } from './figuraGeometrica';

export class Circulo extends FiguraGeometrica{
    private radio: number;

    constructor(radio: number){
        super('Circulo');
        this.radio = radio;
    }

    override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}