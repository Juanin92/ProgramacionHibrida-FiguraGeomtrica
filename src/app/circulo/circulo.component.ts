import { Component } from '@angular/core';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [],
})
export class CirculoComponent {

  radioIngresado: number | null = null;
  perimetro: number | null = null;
  calculado: boolean = false;

  calcularPerimetro(): void{
    if(this.radioIngresado != null && this.radioIngresado > 0){
      const circulo = new Circulo(this.radioIngresado);
      this.perimetro = circulo.calcularPerimetro();
      this.calculado = true;
    }else{
      this.perimetro = null;
      this.calculado = false;
    }
  }
}
