import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { FieldTree, form, FormField, FormRoot, required, validate } from '@angular/forms/signals';
import { Appointment, AppointmentService } from '../appointment.service';
import { getAvailableDays } from '../available-days';
import { CLINIC, CLOSED_DATES, DAYS_TO_SHOW, INSURANCES, REASONS, TIMES } from '../clinic.config';
import { formatPhone, isValidPhone } from '../phone';
import { formatRut, isValidRut } from '../rut';

const EMPTY_APPOINTMENT: Appointment = {
  reason: '',
  day: '',
  time: '',
  insurance: '',
  fullName: '',
  rut: '',
  phone: '',
};

@Component({
  selector: 'app-booking-form',
  imports: [FormField, FormRoot],
  templateUrl: './booking-form.html',
  styleUrl: './booking-form.css',
})
export class BookingForm {
  private readonly appointments = inject(AppointmentService);
  private readonly injector = inject(Injector);
  private readonly title = viewChild.required<ElementRef<HTMLElement>>('title');

  protected readonly clinic = CLINIC;

  /** Lo que la persona va escribiendo. Se conserva al pulsar "Cambiar algo". */
  private readonly model = signal<Appointment>(EMPTY_APPOINTMENT);

  /** Líneas del resumen. Mientras sea null se muestra el formulario. */
  protected readonly summary = signal<{ label: string; value: string }[] | null>(null);

  protected readonly bookingForm = form(
    this.model,
    (path) => {
      required(path.reason, { message: 'Elija el motivo de su consulta.' });
      required(path.day, { message: 'Elija el día que más le acomode.' });
      required(path.time, { message: 'Elija la hora que más le acomode.' });
      required(path.insurance, { message: 'Elija Fonasa o Isapre.' });

      required(path.fullName, { message: 'Escriba su nombre y apellido.' });
      validate(path.fullName, ({ value }) =>
        value() && value().trim().split(/\s+/).length < 2
          ? { kind: 'fullName', message: 'Escriba su nombre y también su apellido.' }
          : null,
      );

      required(path.rut, { message: 'Escriba su RUT, por ejemplo 12.345.678-5.' });
      validate(path.rut, ({ value }) =>
        value() && !isValidRut(value())
          ? { kind: 'rut', message: 'Revise su RUT. Debe ser como este: 12.345.678-5.' }
          : null,
      );

      required(path.phone, { message: 'Escriba su teléfono, por ejemplo 9 1234 5678.' });
      validate(path.phone, ({ value }) =>
        value() && !isValidPhone(value())
          ? { kind: 'phone', message: 'Revise su teléfono. Debe tener 9 números: 9 1234 5678.' }
          : null,
      );
    },
    {
      submission: {
        action: () => this.confirm(),
        onInvalid: (field) => this.goToFirstError(field),
      },
    },
  );

  private readonly days = getAvailableDays(new Date(), DAYS_TO_SHOW, CLOSED_DATES);

  /** Las cuatro preguntas que se responden pulsando un botón. */
  protected readonly choices = [
    {
      id: 'reason',
      question: '1. ¿Cuál es el motivo de su consulta?',
      field: this.bookingForm.reason,
      options: REASONS,
    },
    {
      id: 'day',
      question: '2. ¿Qué día le acomoda?',
      field: this.bookingForm.day,
      options: this.days,
    },
    {
      id: 'time',
      question: '3. ¿A qué hora?',
      field: this.bookingForm.time,
      options: TIMES,
    },
    {
      id: 'insurance',
      question: '4. ¿Qué previsión de salud tiene?',
      field: this.bookingForm.insurance,
      options: INSURANCES,
    },
  ];

  /** Mensaje de error del campo, solo si la persona ya pasó por él o intentó enviar. */
  protected errorOf(field: FieldTree<string>): string {
    const state = field();
    return state.touched() ? (state.errors()[0]?.message ?? '') : '';
  }

  /** Al salir del campo, ordena el RUT con puntos y guion. */
  protected tidyRut(): void {
    const rut = this.bookingForm.rut().value;
    if (isValidRut(rut())) rut.set(formatRut(rut()));
  }

  /** Vuelve al formulario sin borrar lo escrito. */
  protected edit(): void {
    this.summary.set(null);
    this.goToTitle();
  }

  private async confirm(): Promise<undefined> {
    const data = this.model();
    const appointment: Appointment = {
      ...data,
      fullName: data.fullName.trim(),
      rut: formatRut(data.rut),
      phone: formatPhone(data.phone),
    };
    await this.appointments.requestAppointment(appointment);

    const labelOf = (options: { value: string; label: string }[], value: string) =>
      options.find((option) => option.value === value)?.label ?? value;

    this.summary.set([
      { label: 'Día', value: labelOf(this.days, appointment.day) },
      { label: 'Hora', value: labelOf(TIMES, appointment.time) },
      { label: 'Motivo', value: appointment.reason },
      { label: 'Previsión', value: appointment.insurance },
      { label: 'Nombre', value: appointment.fullName },
      { label: 'RUT', value: appointment.rut },
      { label: 'Teléfono', value: appointment.phone },
    ]);
    this.goToTitle();
    return undefined;
  }

  /** Lleva la pantalla y el foco al primer campo con error, mostrando la pregunta completa. */
  private goToFirstError(field: FieldTree<Appointment>): void {
    field().errorSummary()[0]?.fieldTree().focusBoundControl({ preventScroll: true });
    document.activeElement?.closest('.field')?.scrollIntoView();
  }

  /** Lleva la pantalla y el foco al título cuando Angular ya cambió el contenido. */
  private goToTitle(): void {
    afterNextRender(
      () => {
        const title = this.title().nativeElement;
        title.focus({ preventScroll: true });
        title.scrollIntoView();
      },
      { injector: this.injector },
    );
  }
}
