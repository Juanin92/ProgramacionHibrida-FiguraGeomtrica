import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText } from '@ionic/angular';

import { TrianguloEscaleno } from '../model/trianguloEscaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [DecimalPipe, FormsModule,IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonItem, IonInput, FormsModule, IonButton, IonText],
})
export class TrianguloComponent {
  
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mostrarResultado: boolean = false;

  calcularPerimetro(): void{
    if(this.ladoA !== null && this.ladoB !== null && this.ladoC !== null
      && this.ladoA > 0 && this.ladoB > 0 && this.ladoC > 0){
        const triangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
        this.perimetro = triangulo.calcularPerimetro();
        this.mostrarResultado = true;
    }else{
      this.perimetro = null;
      this.mostrarResultado = false;
    }
  }
}
