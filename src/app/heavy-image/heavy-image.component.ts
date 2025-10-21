import { Component } from '@angular/core';

@Component({
  selector: 'app-heavy-image',
  standalone: true,
  template: `
    <h3>Imagen pesada cargada</h3>
    <img
      src="https://picsum.photos/1600/900"
      width="800"
      height="450"
      alt="Imagen grande"
    />
  `,
  styles: [`
    img {
      display: block;
      margin: 1rem auto;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
  `]
})
export class HeavyImageComponent {}
