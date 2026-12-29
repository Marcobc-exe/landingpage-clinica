import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { BookingForm } from './booking-form/booking-form';
import { CLINIC } from './clinic.config';

@Component({
  selector: 'app-root',
  imports: [BookingForm, NgOptimizedImage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly clinic = CLINIC;

  protected readonly photos = [
    {
      src: 'images/recepcion.jpg',
      title: 'Recepción',
      alt: 'Mesón de recepción amplio y bien iluminado',
    },
    {
      src: 'images/sala-de-espera.jpg',
      title: 'Sala de espera',
      alt: 'Sala de espera con sofás de color turquesa y una planta',
    },
    {
      src: 'images/box-dental.jpg',
      title: 'Box dental',
      alt: 'Consulta con sillón dental, lavamanos y ventana',
    },
  ];
}
