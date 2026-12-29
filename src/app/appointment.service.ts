import { Injectable } from '@angular/core';

export interface Appointment {
  reason: string;
  /** Fecha en formato "2027-01-04". */
  day: string;
  /** Hora en formato "15:00". */
  time: string;
  insurance: string;
  fullName: string;
  rut: string;
  phone: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  /**
   * SIMULACIÓN: no envía ni guarda nada.
   * Cuando exista el backend, aquí irá la petición HTTP y el resto de la página no cambiará.
   */
  async requestAppointment(_appointment: Appointment): Promise<void> {}
}
