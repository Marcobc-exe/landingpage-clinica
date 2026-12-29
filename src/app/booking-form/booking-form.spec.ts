import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingForm } from './booking-form';

describe('BookingForm', () => {
  let fixture: ComponentFixture<BookingForm>;
  let page: HTMLElement;

  const button = (text: string) =>
    [...page.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)!;

  const click = async (element: HTMLElement) => {
    element.click();
    await fixture.whenStable();
  };

  /** Pulsa la opción número `index` de cada una de las cuatro preguntas. */
  const chooseAll = async (index: number) => {
    for (const group of page.querySelectorAll('fieldset')) {
      await click(group.querySelectorAll('input')[index]);
    }
  };

  const type = async (id: string, value: string) => {
    const input = page.querySelector<HTMLInputElement>(`#${id}`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  };

  const errors = () =>
    [...page.querySelectorAll('.error')].map((e) => e.textContent?.trim()).filter(Boolean);

  beforeEach(async () => {
    // jsdom no sabe desplazar la pantalla.
    Element.prototype.scrollIntoView = () => {};

    fixture = TestBed.createComponent(BookingForm);
    page = fixture.nativeElement;
    document.body.append(page);
    await fixture.whenStable();
  });

  afterEach(() => page.remove());

  it('empieza sin mostrar errores', () => {
    expect(errors()).toEqual([]);
  });

  it('al enviar vacío muestra los 7 errores y lleva el foco al primero', async () => {
    await click(button('Pedir mi cita'));

    expect(errors()).toHaveLength(7);
    expect(document.activeElement).toBe(page.querySelector('fieldset input'));
  });

  it('avisa si el RUT o el teléfono están mal escritos', async () => {
    await type('rut', '12.345.678-9');
    await type('phone', '1234');

    expect(errors()).toEqual([
      'Revise su RUT. Debe ser como este: 12.345.678-5.',
      'Revise su teléfono. Debe tener 9 números: 9 1234 5678.',
    ]);
  });

  it('muestra el resumen con aviso de demostración y conserva los datos al cambiar algo', async () => {
    await chooseAll(1);
    await type('fullName', 'Rosa Pérez');
    await type('rut', '123456785');
    await type('phone', '912345678');
    await click(button('Pedir mi cita'));

    expect(page.textContent).toContain('no se ha enviado a ninguna clínica');
    const values = [...page.querySelectorAll('dd')].map((d) => d.textContent);
    expect(values.slice(1)).toEqual([
      '10:00 de la mañana',
      'Limpieza dental',
      'Isapre',
      'Rosa Pérez',
      '12.345.678-5',
      '+56 9 1234 5678',
    ]);

    await click(button('Cambiar algo'));

    expect(page.querySelector<HTMLInputElement>('#fullName')!.value).toBe('Rosa Pérez');
    expect(page.querySelectorAll('input:checked')).toHaveLength(4);
  });
});
