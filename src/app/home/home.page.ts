import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonSelect, IonSelectOption } from '@ionic/angular';

import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [FormsModule,IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonSelect, IonSelectOption, CirculoComponent,TrianguloComponent],
})
export class HomePage {
  figuraSeleccionada: 'circulo' | 'triangulo' | null = null;
}
