import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('miejscowosci');
  towns: Array<{
    id: number;
    name: string;
    population: number;
    wojewodztwo: string;
    atrakcja: string;
    opis: string;
    image?: string | null;
  }> = [];

  selectedTown: {
    id: number;
    name: string;
    population: number;
    wojewodztwo: string;
    atrakcja: string;
    opis: string;
    image?: string | null;
  } | null = null;

  addTown(name: string, population: string | number, wojewodztwo: string, atrakcja: string, opis: string, image?: string) {
    const n = (name || '').toString().trim();
    if (!n) return;
    const town = {
      id: Date.now(),
      name: n,
      population: Number(population) || 0,
      wojewodztwo: (wojewodztwo || '').toString().trim(),
      atrakcja: (atrakcja || '').toString().trim(),
      opis: (opis || '').toString().trim(),
      image: (image || null)
    };
    this.towns.push(town);
    this.selectedTown = town;
  }

  selectTown(town: any) {
    this.selectedTown = town;
  }
}
