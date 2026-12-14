import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Toast } from 'primeng/toast';

@Component({
  imports: [RouterOutlet, Header, Toast],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('online-bookstore');

  protected skipToMain(event: MouseEvent, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
