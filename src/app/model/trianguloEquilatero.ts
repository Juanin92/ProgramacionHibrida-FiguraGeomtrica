import { TrianguloEscaleno } from "./trianguloEscaleno";

export class TrianguloEquilatero extends TrianguloEscaleno{
    constructor(ladoA: number){
        super(ladoA, ladoA, ladoA);
    }
}