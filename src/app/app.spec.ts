import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CLINIC } from './clinic.config';

describe('App', () => {
  it('muestra el nombre, el teléfono y las 4 fotos con descripción', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('header')!.textContent).toContain(CLINIC.name);
    expect(page.querySelector('header a')!.getAttribute('href')).toBe(CLINIC.phoneLink);

    const images = [...page.querySelectorAll('img')];
    expect(images).toHaveLength(4);
    expect(images.every((image) => image.alt)).toBe(true);
  });
});
