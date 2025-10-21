import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EstadoService } from './estado.service';
import { CommonModule } from '@angular/common';
import { HeavyImageComponent } from './heavy-image/heavy-image.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HeavyImageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  Math = Math;
  title = 'proyectov18';

  constructor(public state: EstadoService) {}

  addItem(input: HTMLInputElement) {
    const name = input.value.trim();
    if (!name) return;
    this.state.add(name);
    input.value = ''; // limpiar input al añadir
  }
}
