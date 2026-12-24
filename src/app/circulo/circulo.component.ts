import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonItem, IonCardContent, IonImg, IonInput, IonButton, IonText } from "@ionic/angular";

import { Circulo } from '../model/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [DecimalPipe, FormsModule, IonText, IonButton, IonInput, IonImg, IonCardContent, IonItem, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, ],
})
export class CirculoComponent {

  radioIngresado: number | null = null;
  perimetro: number | null = null;
  mostrarResultado: boolean = false;

  calcularPerimetro(): void{
    if(this.radioIngresado != null && this.radioIngresado > 0){
      const circulo = new Circulo(this.radioIngresado);
      this.perimetro = circulo.calcularPerimetro();
      this.mostrarResultado = true;
    }else{
      this.perimetro = null;
      this.mostrarResultado = false;
    }
  }
}
